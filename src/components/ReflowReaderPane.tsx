import type { SemanticBlock } from '../types/documents';
import type { ActivePipelineId, ReadingProfile } from '../types/profile';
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
  const surfaceStyle = profileToSurfaceStyle(profile);

  return (
    <section
      className="reader-surface-shell"
      aria-label={`Fokuslexia reflowed reader view of ${title}`}
    >
      <div className="reader-surface-header">
        <span className="reader-surface-pipeline">{PIPELINE_TITLES[pipeline]}</span>
        <span className="reader-surface-code">
          {documentCode} · {profile.fontFamily} {profile.fontSizePx}px
        </span>
      </div>

      <div
        className="reader-surface-canvas"
        data-fx-surface=""
        data-fx-theme={profile.themePreset}
        style={surfaceStyle}
      >
        <article className="reader-surface-column">
          <p className="reader-doc-source">{sourceLabel}</p>
          <h3 className="reader-doc-title">{title}</h3>

          <div className="reader-blocks-list">
            {blocks.map((block) => {
              if (block.tag === 'h2') {
                return (
                  <h4 key={block.id} className="reader-block reader-block-heading">
                    {block.text}
                  </h4>
                );
              }
              if (block.tag === 'li') {
                return (
                  <p key={block.id} className="reader-block reader-block-list-item">
                    <span className="reader-block-bullet" aria-hidden="true">
                      •
                    </span>
                    {block.text}
                  </p>
                );
              }
              return (
                <p key={block.id} className="reader-block">
                  {block.text}
                </p>
              );
            })}
          </div>
        </article>
      </div>

      <div className="reader-surface-footer">
        <span>
          Focus Mode:{' '}
          <strong>
            {profile.focusMode === 'off'
              ? 'Off (select Line or Paragraph to activate spotlight)'
              : `${profile.focusMode === 'line' ? 'Line' : 'Paragraph'} · Up/Down or J/K: Move · Esc: Exit Focus`}
          </strong>
        </span>
        {profile.focusMode !== 'off' && onExitFocus ? (
          <button type="button" className="reader-mini-btn" onClick={onExitFocus}>
            Exit Focus (Esc)
          </button>
        ) : null}
      </div>
    </section>
  );
}
