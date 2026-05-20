"use client";

import { useState, useEffect, useCallback } from "react";
import clientAxios from "@/lib/clientAxios";

const LANG_KEY = "preferred_lang";

export const useTranslate = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentLang, setCurrentLang] = useState<"KR" | "JP">("KR");

  // ✅ 페이지 진입 시 저장된 언어 불러오기
  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as "KR" | "JP" | null;
    if (saved) setCurrentLang(saved);
  }, []);

  // ✅ 페이지 전체 번역
  const translatePage = useCallback(async (targetLang: "KR" | "JP") => {
    if (isLoading) return;

    setIsLoading(true);

    const elements = document.querySelectorAll("[data-translate]");
    const texts = Array.from(elements).map((el) => el.textContent || "");

    if (texts.length === 0) {
      setIsLoading(false);
      return;
    }

    try {
      for (const el of elements) {
        const original = el.textContent || "";
        if (!original) continue;

        // 🔥 1. 캐시 조회
        const cacheRes = await clientAxios.get("/translate/cache", {
          params: { original, targetLang },
        });

        let translated = "";

        // 🔥 추가: 안전 체크
        if (cacheRes.status === 200 && cacheRes.data?.translated) {
          translated = cacheRes.data.translated;
        } else {
          // 🔥 2. 번역 API 호출
          const translateRes = await clientAxios.post("/translate", {
            original,
            targetLang,
          });

          translated = translateRes.data.translated;

          // 🔥 3. 캐시 저장
          await clientAxios.post("/translate/cache", {
            original,
            translated,
            targetLang,
          });
        }

        el.textContent = translated;
      }

      setCurrentLang(targetLang);
      localStorage.setItem(LANG_KEY, targetLang);
    } catch (error) {
      console.error("번역 오류:", error);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  // ✅ 단일 텍스트 번역
  const handleTranslate = useCallback(async (text: string): Promise<string> => {
    if (!text) return "";

    setIsLoading(true);

    try {
      const cacheRes = await clientAxios.get("/translate/cache", {
        params: { original: text, targetLang: currentLang },
      });

      if (cacheRes.status === 200 && cacheRes.data?.translated) {
        return cacheRes.data.translated;
      }

      const translateRes = await clientAxios.post("/translate", {
        original: text,
        targetLang: currentLang,
      });

      const translated = translateRes.data.translated;

      await clientAxios.post("/translate/cache", {
        original: text,
        translated,
        targetLang: currentLang,
      });

      return translated;
    } catch (error) {
      console.error("번역 오류:", error);
      return "";
    } finally {
      setIsLoading(false);
    }
  }, [currentLang]);

  return { translatePage, handleTranslate, isLoading, currentLang };
};