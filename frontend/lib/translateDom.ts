const SKIPPED_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "INPUT",
  "TEXTAREA",
  "SELECT",
  "OPTION",
  "BUTTON",
]);

export const collectTranslatableTextNodes = (
  root: ParentNode = document.body
) => {
  const scopes =
    root instanceof Element && root.matches("[data-realtime-translate]")
      ? [root]
      : Array.from(root.querySelectorAll("[data-realtime-translate]"));

  const nodes: Text[] = [];

  scopes.forEach((scope) => {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;

        if (!parent) return NodeFilter.FILTER_REJECT;
        if (!parent.closest("[data-realtime-translate]")) {
          return NodeFilter.FILTER_REJECT;
        }
        if (SKIPPED_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
        if (parent.closest("[data-no-translate]")) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;

        return NodeFilter.FILTER_ACCEPT;
      },
    });

    while (walker.nextNode()) {
      nodes.push(walker.currentNode as Text);
    }
  });

  return nodes;
};
