"use client";

import { translateRealtimeNodes } from "@/lib/realtimeTranslate";
import { applyFixedTranslations, getSavedLanguage } from "@/lib/uiTranslations";
import { useEffect } from "react";

export default function TranslateProvider({ children }: { children: React.ReactNode }) {

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const applyTranslations = () => {
      const saved = getSavedLanguage();
      applyFixedTranslations(saved);

      if (saved !== "JP") return;

      void translateRealtimeNodes(saved).catch((err) => {
        console.error("자동 번역 실패:", err);
      });
    };

    const scheduleTranslations = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(applyTranslations, 300);
    };

    scheduleTranslations();

    const observer = new MutationObserver(scheduleTranslations);
    observer.observe(document.body, {
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    });

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return <>{children}</>;
}
