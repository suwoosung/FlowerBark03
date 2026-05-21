"use client";

import { translateRealtimeNodes } from "@/lib/realtimeTranslate";
import {
  applyFixedTranslations,
  getSavedLanguage,
  LANGUAGE_CHANGE_EVENT,
} from "@/lib/uiTranslations";
import { useEffect } from "react";

export default function TranslateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    let cancelled = false;
    let scheduled: number | null = null;
    let running = false;
    let rerunRequested = false;

    const runTranslation = async () => {
      if (cancelled) return;

      if (running) {
        rerunRequested = true;
        return;
      }

      running = true;
      const lang = getSavedLanguage();

      applyFixedTranslations(lang);

      try {
        await translateRealtimeNodes(lang);
      } catch (err) {
        console.error("Realtime translation failed:", err);
      } finally {
        running = false;
      }

      if (rerunRequested && !cancelled) {
        rerunRequested = false;
        await runTranslation();
      }
    };

    const scheduleTranslation = () => {
      if (scheduled) {
        window.clearTimeout(scheduled);
      }

      scheduled = window.setTimeout(() => {
        scheduled = null;
        void runTranslation();
      }, 100);
    };

    const observer = new MutationObserver((mutations) => {
      const shouldTranslate = mutations.some((mutation) => {
        const target = mutation.target;
        const parent =
          target instanceof Element ? target : target.parentElement;

        return !parent?.closest("[data-no-translate]");
      });

      if (shouldTranslate) scheduleTranslation();
    });

    window.addEventListener(LANGUAGE_CHANGE_EVENT, scheduleTranslation);
    observer.observe(document.body, {
      childList: true,
      characterData: true,
      subtree: true,
    });

    void runTranslation();

    return () => {
      cancelled = true;
      if (scheduled) {
        window.clearTimeout(scheduled);
      }
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, scheduleTranslation);
      observer.disconnect();
    };
  }, []);

  return <>{children}</>;
}
