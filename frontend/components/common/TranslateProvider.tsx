"use client";

import { useEffect } from "react";

const LANG_KEY = "preferred_lang";
const TRANSLATION_CACHE_KEY = "translation_cache";

export default function TranslateProvider({ children }: { children: React.ReactNode }) {

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as "KR" | "JP" | null;
    if (!saved || saved === "KR") return;

    const cacheRaw = localStorage.getItem(TRANSLATION_CACHE_KEY);
    const translationCache: Record<string, string> = cacheRaw ? JSON.parse(cacheRaw) : {};

    const timer = setTimeout(async () => {

      // ✅ 전체 텍스트 노드 자동 수집
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) => {
            const tag = node.parentElement?.tagName;
            if (
              tag === "SCRIPT" ||
              tag === "STYLE" ||
              tag === "INPUT" ||
              tag === "TEXTAREA"
            ) return NodeFilter.FILTER_REJECT;
            if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        }
      );

      const nodes: Text[] = [];
      while (walker.nextNode()) {
        nodes.push(walker.currentNode as Text);
      }

      if (nodes.length === 0) return;

      // ✅ localStorage 캐시에 없는 텍스트만 API 호출
      const uncachedNodes = nodes.filter(
        (node) => !translationCache[node.textContent || ""]
      );
      const uncachedTexts = uncachedNodes.map((n) => n.textContent || "");

      if (uncachedTexts.length > 0) {
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: uncachedTexts, targetLang: saved }),
          });

          const data = await res.json();
          if (data.translatedTexts) {
            uncachedNodes.forEach((node, i) => {
              const original = node.textContent || "";
              const translated = data.translatedTexts[i];
              if (translated) {
                translationCache[original] = translated; // ✅ 캐시 저장
              }
            });
          }
        } catch (err) {
          console.error("자동 번역 실패:", err);
        }
      }

      // ✅ 전체 노드에 번역 적용 (캐시 포함)
      nodes.forEach((node) => {
        const original = node.textContent || "";
        if (translationCache[original]) {
          node.textContent = translationCache[original];
        }
      });

      // ✅ localStorage에 캐시 저장
      localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(translationCache));

    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return <>{children}</>;
}