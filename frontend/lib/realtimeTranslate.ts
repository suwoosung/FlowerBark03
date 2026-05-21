import { collectTranslatableTextNodes } from "@/lib/translateDom";
import { Language } from "@/lib/uiTranslations";

const getOriginalText = (node: Text) => {
  const parent = node.parentElement;
  if (
    parent?.dataset.translationText &&
    parent.dataset.translationText !== node.textContent
  ) {
    return node.textContent ?? "";
  }

  return parent?.dataset.translationOriginal ?? node.textContent ?? "";
};

export const restoreRealtimeTranslations = (
  root: ParentNode = document.body
) => {
  collectTranslatableTextNodes(root).forEach((node) => {
    const parent = node.parentElement;
    const original = parent?.dataset.translationOriginal;

    if (!parent || !original) return;

    node.textContent = original;
    delete parent.dataset.translationLang;
    delete parent.dataset.translationOriginal;
    delete parent.dataset.translationText;
  });
};

export const translateRealtimeNodes = async (
  targetLang: Language,
  root: ParentNode = document.body
) => {
  if (targetLang === "KR") {
    restoreRealtimeTranslations(root);
    return;
  }

  const nodes = collectTranslatableTextNodes(root).filter((node) => {
    const parent = node.parentElement;
    if (!parent) return false;
    if (
      parent.dataset.translationLang === targetLang &&
      parent.dataset.translationText === node.textContent
    ) {
      return false;
    }

    return !!getOriginalText(node).trim();
  });

  if (nodes.length === 0) return;

  const originalTexts = nodes.map(getOriginalText);
  const res = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texts: originalTexts, targetLang }),
  });

  const data = await res.json();
  if (!data.translatedTexts) return;

  nodes.forEach((node, index) => {
    const parent = node.parentElement;
    const translated = data.translatedTexts[index];

    if (!parent || !translated) return;

    parent.dataset.translationOriginal = getOriginalText(node);
    parent.dataset.translationLang = targetLang;
    parent.dataset.translationText = translated;
    node.textContent = translated;
  });
};
