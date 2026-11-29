export interface VisualLineBand {
  index: number;
  blockIndex: number;
  top: number;
  height: number;
}

// Measures real rendered text lines via Range.getClientRects() relative to the blocks container.
export function computeVisualLineBands(containerEl: HTMLElement): VisualLineBand[] {
  const containerRect = containerEl.getBoundingClientRect();
  const blockNodes = Array.from(containerEl.querySelectorAll<HTMLElement>('[data-fx-block-index]'));
  const bands: VisualLineBand[] = [];

  for (const blockEl of blockNodes) {
    const blockIndex = Number(blockEl.dataset.fxBlockIndex ?? '0');
    const walker = document.createTreeWalker(blockEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.textContent || !node.textContent.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        const parent = node.parentElement;
        if (parent?.getAttribute('aria-hidden') === 'true') {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const blockLines: { top: number; bottom: number }[] = [];
    let current = walker.nextNode();

    while (current) {
      const range = document.createRange();
      range.selectNodeContents(current);
      const rects = Array.from(range.getClientRects());

      for (const rect of rects) {
        if (rect.width < 1 || rect.height < 1) continue;
        const relTop = rect.top - containerRect.top;
        const relBottom = rect.bottom - containerRect.top;
        const tolerance = Math.max(4, rect.height * 0.45);

        const existing = blockLines.find((line) => Math.abs(line.top - relTop) <= tolerance);
        if (existing) {
          existing.top = Math.min(existing.top, relTop);
          existing.bottom = Math.max(existing.bottom, relBottom);
        } else {
          blockLines.push({ top: relTop, bottom: relBottom });
        }
      }

      current = walker.nextNode();
    }

    blockLines.sort((a, b) => a.top - b.top);
    for (const line of blockLines) {
      bands.push({
        index: bands.length,
        blockIndex,
        top: Math.round(line.top * 10) / 10,
        height: Math.round((line.bottom - line.top) * 10) / 10,
      });
    }
  }

  return bands;
}

export function findClosestLineIndex(lines: VisualLineBand[], relativeY: number): number {
  if (lines.length === 0) return 0;

  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const centerY = line.top + line.height / 2;
    const distance = Math.abs(centerY - relativeY);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
  }

  return bestIndex;
}
