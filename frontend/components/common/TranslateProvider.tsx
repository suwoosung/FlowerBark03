"use client";

import { translateRealtimeNodes } from "@/lib/realtimeTranslate";
import { applyFixedTranslations, getSavedLanguage } from "@/lib/uiTranslations";
import { useEffect } from "react";

export default function TranslateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    let cancelled = false;

    const runTranslation = async () => {
      if (cancelled) return;

      const lang = getSavedLanguage();

      // 1️⃣ 정적 번역 (data-i18n)
      applyFixedTranslations(lang);

      // 2️⃣ 실시간 번역 (JP일 때만)
      if (lang === "JP") {
        try {
          await translateRealtimeNodes(lang);
        } catch (err) {
          console.error("자동 번역 실패:", err);
        }
      }
    };

    // 🔥 핵심: 딱 1번만 실행
    runTranslation();

    return () => {
      cancelled = true;
    };
  }, []);

  return <>{children}</>;
}