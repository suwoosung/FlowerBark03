"use client";

import { useState, useEffect, useCallback } from "react";
import clientAxios from "@/lib/clientAxios";

const LANG_KEY = "preferred_lang";

export const useTranslate = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentLang, setCurrentLang] = useState<"KR" | "JP">("KR");

  // ✅ 초기 언어 로드
  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as "KR" | "JP" | null;
    if (saved) setCurrentLang(saved);
  }, []);

  // =========================
  // 🌍 전체 페이지 번역
  // =========================
  const translatePage = useCallback(
    async (targetLang: "KR" | "JP") => {
      if (isLoading) return;

      setIsLoading(true);

      try {
        const elements = document.querySelectorAll("[data-translate]");

        if (!elements.length) return;

        await Promise.all(
          Array.from(elements).map(async (el) => {
            const htmlEl = el as HTMLElement;

            // ✅ 1. 원문 보존 (핵심)
            const original =
              htmlEl.getAttribute("data-original") ||
              htmlEl.textContent ||
              "";

            if (!htmlEl.getAttribute("data-original")) {
              htmlEl.setAttribute("data-original", original);
            }

            // 빈 값 방지
            if (!original.trim()) return;

            // =========================
            // 🔥 2. 캐시 조회
            // =========================
            let translated = "";

            try {
              const cacheRes = await clientAxios.get("/translate/cache", {
                params: { original, targetLang },
              });

              if (cacheRes.data?.translated) {
                translated = cacheRes.data.translated;
              }
            } catch (e) {
              // 캐시 실패는 무시
            }

            // =========================
            // 🔥 3. 번역 API 호출
            // =========================
            if (!translated) {
              const translateRes = await clientAxios.post("/translate", {
                original,
                targetLang,
              });

              translated = translateRes.data.translated;

              // =========================
              // 🔥 4. 캐시 저장
              // =========================
              try {
                await clientAxios.post("/translate/cache", {
                  original,
                  translated,
                  targetLang,
                });
              } catch (e) {}
            }

            // =========================
            // 🔥 5. DOM 업데이트
            // =========================
            htmlEl.textContent = translated;
          })
        );

        setCurrentLang(targetLang);
        localStorage.setItem(LANG_KEY, targetLang);
      } catch (error) {
        console.error("전체 번역 오류:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading]
  );

  // =========================
  // 🔤 단일 텍스트 번역
  // =========================
  const handleTranslate = useCallback(
    async (text: string): Promise<string> => {
      if (!text) return "";

      try {
        setIsLoading(true);

        // 1. 캐시 조회
        try {
          const cacheRes = await clientAxios.get("/translate/cache", {
            params: { original: text, targetLang: currentLang },
          });

          if (cacheRes.data?.translated) {
            return cacheRes.data.translated;
          }
        } catch {}

        // 2. 번역 API
        const translateRes = await clientAxios.post("/translate", {
          original: text,
          targetLang: currentLang,
        });

        const translated = translateRes.data.translated;

        // 3. 캐시 저장
        try {
          await clientAxios.post("/translate/cache", {
            original: text,
            translated,
            targetLang: currentLang,
          });
        } catch {}

        return translated;
      } catch (error) {
        console.error("단일 번역 오류:", error);
        return "";
      } finally {
        setIsLoading(false);
      }
    },
    [currentLang]
  );

  return {
    translatePage,
    handleTranslate,
    isLoading,
    currentLang,
  };
};