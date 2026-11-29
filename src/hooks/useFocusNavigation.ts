import { useCallback, useEffect, useState, type RefObject } from 'react';
import type { FocusMode, ReadingProfile } from '../types/profile';
import {
  computeVisualLineBands,
  findClosestLineIndex,
  type VisualLineBand,
} from '../lib/lineRectEngine';

interface UseFocusNavigationOptions {
  focusMode: FocusMode;
  blockCount: number;
  contentKey: string;
  profile: ReadingProfile;
  blocksContainerRef: RefObject<HTMLDivElement | null>;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  onExitFocus?: () => void;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function useFocusNavigation({
  focusMode,
  blockCount,
  contentKey,
  profile,
  blocksContainerRef,
  scrollContainerRef,
  onExitFocus,
}: UseFocusNavigationOptions) {
  const [activeBlockIndex, setActiveBlockIndex] = useState(0);
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [lines, setLines] = useState<VisualLineBand[]>([]);

  // Reset indices cleanly when switching documents or pasted content.
  useEffect(() => {
    setActiveBlockIndex(0);
    setActiveLineIndex(0);
  }, [contentKey]);

  const recomputeLines = useCallback(() => {
    const container = blocksContainerRef.current;
    if (!container || focusMode !== 'line') {
      setLines([]);
      return;
    }
    const measured = computeVisualLineBands(container);
    setLines(measured);
    setActiveLineIndex((prev) =>
      measured.length === 0 ? 0 : Math.min(prev, measured.length - 1)
    );
  }, [blocksContainerRef, focusMode]);

  // Recalculate visual lines on typography/profile changes, font loading, and container resize.
  useEffect(() => {
    if (focusMode !== 'line') {
      setLines([]);
      return;
    }

    let rafId = window.requestAnimationFrame(recomputeLines);
    const container = blocksContainerRef.current;

    const observer =
      typeof ResizeObserver !== 'undefined' && container
        ? new ResizeObserver(() => {
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(recomputeLines);
          })
        : null;

    if (observer && container) {
      observer.observe(container);
    }

    let cancelled = false;
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(recomputeLines);
        }
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [
    focusMode,
    contentKey,
    profile.fontFamily,
    profile.fontSizePx,
    profile.letterSpacingEm,
    profile.wordSpacingEm,
    profile.lineHeight,
    profile.paragraphSpacingEm,
    profile.maxWidthCh,
    blocksContainerRef,
    recomputeLines,
  ]);

  const scrollTargetIntoView = useCallback(
    (targetOffsetTop: number, targetHeight: number) => {
      const scroller = scrollContainerRef.current;
      const blocksEl = blocksContainerRef.current;
      if (!scroller || !blocksEl) return;

      const blocksOffsetInsideScroller = blocksEl.offsetTop;
      const absoluteTop = blocksOffsetInsideScroller + targetOffsetTop;
      const viewTop = scroller.scrollTop;
      const viewHeight = scroller.clientHeight;
      const padding = 48;

      if (absoluteTop < viewTop + padding || absoluteTop + targetHeight > viewTop + viewHeight - padding) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const desiredTop = Math.max(0, absoluteTop - viewHeight * 0.36);
        scroller.scrollTo({
          top: desiredTop,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [blocksContainerRef, scrollContainerRef]
  );

  const stepFocus = useCallback(
    (delta: -1 | 1) => {
      if (focusMode === 'paragraph' && blockCount > 0) {
        setActiveBlockIndex((prev) => {
          const next = Math.max(0, Math.min(blockCount - 1, prev + delta));
          const container = blocksContainerRef.current;
          const targetEl = container?.querySelector<HTMLElement>(`[data-fx-block-index="${next}"]`);
          if (targetEl) {
            scrollTargetIntoView(targetEl.offsetTop, targetEl.offsetHeight);
          }
          return next;
        });
      } else if (focusMode === 'line' && lines.length > 0) {
        setActiveLineIndex((prev) => {
          const next = Math.max(0, Math.min(lines.length - 1, prev + delta));
          const band = lines[next];
          if (band) {
            scrollTargetIntoView(band.top, band.height);
          }
          return next;
        });
      }
    },
    [focusMode, blockCount, lines, blocksContainerRef, scrollTargetIntoView]
  );

  useEffect(() => {
    if (focusMode === 'off') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Let active modal dialogs own Escape first.
      if (document.querySelector('[role="dialog"]')) return;

      if (event.key === 'Escape') {
        if (onExitFocus) {
          event.preventDefault();
          onExitFocus();
        }
        return;
      }

      if (isEditableElement(event.target)) return;

      if (event.key === 'ArrowDown' || event.key === 'j' || event.key === 'J') {
        event.preventDefault();
        stepFocus(1);
      } else if (event.key === 'ArrowUp' || event.key === 'k' || event.key === 'K') {
        event.preventDefault();
        stepFocus(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusMode, stepFocus, onExitFocus]);

  const handlePointerFocus = useCallback(
    (clientY: number, blockIndex: number) => {
      if (focusMode === 'paragraph') {
        setActiveBlockIndex(blockIndex);
      } else if (focusMode === 'line' && lines.length > 0) {
        const container = blocksContainerRef.current;
        if (!container) return;
        const relativeY = clientY - container.getBoundingClientRect().top;
        setActiveLineIndex(findClosestLineIndex(lines, relativeY));
      }
    },
    [focusMode, lines, blocksContainerRef]
  );

  const clampedBlockIndex = blockCount > 0 ? Math.min(activeBlockIndex, blockCount - 1) : 0;
  const activeLine = lines[activeLineIndex] ?? null;

  return {
    activeBlockIndex: clampedBlockIndex,
    activeLineIndex,
    activeLine,
    totalLines: lines.length,
    stepFocus,
    handlePointerFocus,
  };
}
