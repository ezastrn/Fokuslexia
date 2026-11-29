import { useRef } from 'react';
import type { SemanticBlock } from '../types/documents';
import type { ActivePipelineId, ReadingProfile } from '../types/profile';
import { useFocusNavigation } from '../hooks/useFocusNavigation';
import { profileToSurfaceStyle } from '../lib/presets';

interface ReflowReaderPaneProps {
  title: string;
  sourceLabel: string;
  documentCode: string;
  pipeline: ActivePipelineId;
  blocks: SemanticBlock[];
  profile: ReadingProfile;
  onExitFocus?: () => void;
}

const PIPELINE_TITLES: Record<ActivePipelineId, string> = {
  'pipeline-a-html': 'After: Pipeline A (Shadow DOM Reader View)',
  'pipeline-b-pdf': 'After: Pipeline B (pdf-reader.html Linear Reflow)',
  'module-5-fallback': 'Module 5 Safe Fallback Gate',
  'local-paste-lab': 'Local RAM Reflow Surface',
};

export function ReflowReaderPane({
  title,
  sourceLabel,
  documentCode,
  pipeline,
  blocks,
  profile,
  onExitFocus,
}: ReflowReaderPaneProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const blocksContainerRef = useRef<HTMLDivElement>(null);

  const contentKey = `${documentCode}:${blocks.map((b) => b.id).join('|')}:${blocks.length}`;
  const {
    activeBlockIndex,
    activeLineIndex,
    activeLine,
    totalLines,
    stepFocus,
    handlePointerFocus,
  } = useFocusNavigation({
    focusMode: profile.focusMode,
    blockCount: blocks.length,
    contentKey,
    profile,
    blocksContainerRef,
    scrollContainerRef,
    onExitFocus,
  });

  const surfaceStyle = profileToSurfaceStyle(profile);
  const listModeClass =
    profile.focusMode === 'paragraph'
      ? 'is-paragraph-focus'
      : profile.focusMode === 'line'
        ? 'is-line-focus'
        : '';

  const positionLabel =
    profile.focusMode === 'paragraph'
      ? `Paragraph ${blocks.length > 0 ? activeBlockIndex + 1 : 0} / ${blocks.length}`
      : profile.focusMode === 'line'
        ? `Line ${totalLines > 0 ? activeLineIndex + 1 : 0} / ${totalLines}`
        : 'Off';

  return (
    <section
      className="reader-surface-shell"
      aria-label={`Fokuslexia reflowed reader view of ${title}`}
    >
      <div className="reader-surface-header">
        <span className="reader-surface-pipeline">{PIPELINE_TITLES[pipeline]}</span>
        <span className="reader-surface-code tabular-nums">
          {documentCode} · {profile.fontFamily} {profile.fontSizePx}px
        </span>
      </div>

      <div
        ref={scrollContainerRef}
        className="reader-surface-canvas"
        data-fx-surface=""
        data-fx-theme={profile.themePreset}
        style={surfaceStyle}
      >
        <article className="reader-surface-column">
          <p className="reader-doc-source">{sourceLabel}</p>
          <h3 className="reader-doc-title">{title}</h3>

          <div ref={blocksContainerRef} className={`reader-blocks-list ${listModeClass}`}>
            {profile.focusMode === 'line' && activeLine ? (
              <div
                className="line-spotlight-band"
                aria-hidden="true"
                style={{
                  top: `${Math.max(0, activeLine.top - 3)}px`,
                  height: `${activeLine.height + 6}px`,
                }}
              />
            ) : null}

            {blocks.map((block, index) => {
              const isFocusedParagraph =
                profile.focusMode === 'paragraph' && index === activeBlockIndex;
              const isLineHost =
                profile.focusMode === 'line' && activeLine?.blockIndex === index;

              const stateClasses = [
                'reader-block',
                block.tag === 'h2' ? 'reader-block-heading' : '',
                block.tag === 'li' ? 'reader-block-list-item' : '',
                isFocusedParagraph ? 'is-focused-block' : '',
                isLineHost ? 'is-line-host' : '',
                profile.focusMode !== 'off' ? 'is-focus-interactive' : '',
              ]
                .filter(Boolean)
                .join(' ');

              const interactionProps =
                profile.focusMode !== 'off'
                  ? {
                      onClick: (event: React.MouseEvent<HTMLElement>) =>
                        handlePointerFocus(event.clientY, index),
                      onMouseMove: (event: React.MouseEvent<HTMLElement>) => {
                        if (profile.focusMode === 'line') {
                          handlePointerFocus(event.clientY, index);
                        }
                      },
                      onMouseEnter: (event: React.MouseEvent<HTMLElement>) => {
                        if (profile.focusMode === 'paragraph') {
                          handlePointerFocus(event.clientY, index);
                        }
                      },
                    }
                  : {};

              if (block.tag === 'h2') {
                return (
                  <h4
                    key={block.id}
                    data-fx-block-index={index}
                    className={stateClasses}
                    {...interactionProps}
                  >
                    {block.text}
                  </h4>
                );
              }
              if (block.tag === 'li') {
                return (
                  <p
                    key={block.id}
                    data-fx-block-index={index}
                    className={stateClasses}
                    {...interactionProps}
                  >
                    <span className="reader-block-bullet" aria-hidden="true">
                      •
                    </span>
                    {block.text}
                  </p>
                );
              }
              return (
                <p
                  key={block.id}
                  data-fx-block-index={index}
                  className={stateClasses}
                  {...interactionProps}
                >
                  {block.text}
                </p>
              );
            })}
          </div>
        </article>
      </div>

      <div className="reader-surface-footer" aria-live="polite">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            className={`micro-badge tabular-nums ${
              profile.focusMode !== 'off' ? 'micro-badge-lavender' : 'micro-badge-neutral'
            }`}
          >
            {positionLabel}
          </span>
          <span>
            {profile.focusMode === 'off'
              ? 'Select Line or Paragraph Focus Mode to spotlight active text.'
              : 'Up/Down or J/K: Move · Click/Hover: Focus · Esc: Exit Focus'}
          </span>
        </div>

        {profile.focusMode !== 'off' ? (
          <div className="reader-focus-nav-btns">
            <button
              type="button"
              className="reader-mini-btn"
              title="Move focus up (ArrowUp or K)"
              onClick={() => stepFocus(-1)}
              disabled={
                profile.focusMode === 'paragraph'
                  ? activeBlockIndex <= 0
                  : activeLineIndex <= 0
              }
            >
              Prev (K)
            </button>
            <button
              type="button"
              className="reader-mini-btn"
              title="Move focus down (ArrowDown or J)"
              onClick={() => stepFocus(1)}
              disabled={
                profile.focusMode === 'paragraph'
                  ? activeBlockIndex >= blocks.length - 1
                  : activeLineIndex >= totalLines - 1
              }
            >
              Next (J)
            </button>
            {onExitFocus ? (
              <button type="button" className="reader-mini-btn" onClick={onExitFocus}>
                Exit (Esc)
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
