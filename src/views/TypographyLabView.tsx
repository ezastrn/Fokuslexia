import { useEffect, useMemo, useRef, useState } from 'react';
import type { SemanticBlock } from '../types/documents';
import type { PresetId, ReadingProfile, WcagValidationResult } from '../types/profile';
import { ControlPanel } from '../components/ControlPanel';
import { ReaderIcon } from '../components/Icons';
import { ReflowReaderPane } from '../components/ReflowReaderPane';
import { WcagMonitorCard } from '../components/WcagMonitorCard';

interface TypographyLabViewProps {
  profile: ReadingProfile;
  activePresetId: PresetId;
  wcag: WcagValidationResult;
  storageAvailable: boolean;
  onUpdateField: <K extends keyof ReadingProfile>(key: K, value: ReadingProfile[K]) => void;
  onApplyPreset: (presetId: Exclude<PresetId, 'custom'>) => void;
  onResetProfile: () => void;
}

const MAX_LOCAL_CHARS = 25000;

const DEFAULT_LAB_TEXT_ID = `Panduan Singkat Layanan Antrean Puskesmas (Contoh Uji Lokal)

Pasien yang mendaftar kunjungan rawat jalan membawa kartu identitas resmi serta kartu kepesertaan jaminan kesehatan yang aktif. Petugas loket melakukan verifikasi data paling lambat 15 menit sebelum jadwal pemeriksaan poli tujuan.

- Datang sesuai sesi antrean yang tertera pada nomor registrasi harian.
- Sampaikan riwayat alergi obat atau kebutuhan pendampingan membaca kepada petugas informasi.
- Simpan lembar rujukan dan resep tercetak sebelum meninggalkan ruang pelayanan.`;

const DEFAULT_LAB_TEXT_EN = `Everyday Community Service Reading Sample (Local RAM Sandbox)

Paste any dense public notice, academic abstract, or policy circular into this local sandbox to test Fokuslexia typography reflow and Focus Mode without uploading text to any server.

- Adjust letter spacing, word spacing, line height, and column width to verify live WCAG 2.2 SC 1.4.12 checks.
- Switch between Line Mode and Paragraph Mode using ArrowUp, ArrowDown, J, K, or Esc.
- All text remains strictly in browser memory and clears immediately when you click Clear Text.`;

function parseLocalBlocks(raw: string): SemanticBlock[] {
  const chunks = raw
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  const blocks: SemanticBlock[] = [];

  chunks.forEach((chunk, chunkIdx) => {
    const lines = chunk
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const allListLines = lines.length > 0 && lines.every((line) => /^[-*]\s+/.test(line));
    if (allListLines) {
      lines.forEach((line, lineIdx) => {
        blocks.push({
          id: `lab-${chunkIdx}-${lineIdx}`,
          tag: 'li',
          text: line.replace(/^[-*]\s+/, ''),
        });
      });
      return;
    }

    const joined = lines.join(' ');
    const isShortHeading =
      lines.length === 1 && joined.length <= 78 && !/[.!?]$/.test(joined) && chunkIdx < chunks.length - 1;

    blocks.push({
      id: `lab-${chunkIdx}`,
      tag: isShortHeading ? 'h2' : 'p',
      text: joined,
    });
  });

  return blocks;
}

export function TypographyLabView({
  profile,
  activePresetId,
  wcag,
  storageAvailable,
  onUpdateField,
  onApplyPreset,
  onResetProfile,
}: TypographyLabViewProps) {
  const [rawText, setRawText] = useState<string>(DEFAULT_LAB_TEXT_EN);
  const [isRecalculating, setIsRecalculating] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const trimmedLength = rawText.trim().length;
  const charCount = rawText.length;
  const isOverLimit = charCount > MAX_LOCAL_CHARS;

  const parsedBlocks = useMemo(() => {
    if (trimmedLength === 0 || isOverLimit) return [];
    return parseLocalBlocks(rawText);
  }, [rawText, trimmedLength, isOverLimit]);

  const wordCount = useMemo(() => {
    const cleaned = rawText.trim();
    return cleaned ? cleaned.split(/\s+/).length : 0;
  }, [rawText]);

  const triggerSampleLoad = (nextText: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsRecalculating(true);
    setRawText(nextText);
    timerRef.current = window.setTimeout(() => {
      setIsRecalculating(false);
      timerRef.current = null;
    }, 220);
  };

  return (
    <>
      <section className="page-header">
        <div className="page-title-block">
          <h1 className="page-title">Focus &amp; Typography Lab</h1>
          <p className="page-subtitle">
            Paste any passage locally in browser RAM to test WCAG 2.2 SC 1.4.12 spacing and Focus Mode live.
          </p>
        </div>
        <span className="micro-badge micro-badge-lime">Zero Upload · Local RAM Only</span>
      </section>

      <div className="bento-grid">
        <div className="bento-col-7" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <section className="bento-card" aria-labelledby="lab-input-heading">
            <div className="card-header">
              <div className="card-title-group">
                <span className="card-icon-badge" aria-hidden="true">
                  <ReaderIcon />
                </span>
                <div>
                  <h2 id="lab-input-heading" className="card-title">
                    Local Text Paste Sandbox
                  </h2>
                  <p className="card-subtitle">
                    Separate paragraphs with blank lines or start lines with a hyphen (-) for list items.
                  </p>
                </div>
              </div>
              <span className="micro-badge micro-badge-neutral tabular-nums">
                {wordCount} words · {charCount.toLocaleString()} / {MAX_LOCAL_CHARS.toLocaleString()} chars
              </span>
            </div>

            <label htmlFor="local-paste-input" className="slider-label" style={{ display: 'block', marginBottom: 6 }}>
              Source passage (processed locally in browser memory)
            </label>
            <textarea
              id="local-paste-input"
              className="lab-textarea"
              value={rawText}
              onChange={(event) => setRawText(event.target.value)}
              placeholder="Paste any public-service notice, circular, or study paragraph here..."
            />

            <div className="lab-toolbar">
              <div className="lab-btn-group">
                <button
                  type="button"
                  className="secondary-light-btn"
                  style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => triggerSampleLoad(DEFAULT_LAB_TEXT_ID)}
                >
                  Load Indonesian Sample
                </button>
                <button
                  type="button"
                  className="secondary-light-btn"
                  style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => triggerSampleLoad(DEFAULT_LAB_TEXT_EN)}
                >
                  Load English Sample
                </button>
                <button
                  type="button"
                  className="secondary-light-btn"
                  style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => setRawText('')}
                  disabled={charCount === 0}
                >
                  Clear Text
                </button>
              </div>
              <span className="lab-stats-line tabular-nums">
                {parsedBlocks.length} semantic {parsedBlocks.length === 1 ? 'block' : 'blocks'} parsed
              </span>
            </div>
          </section>

          <section className="bento-card" aria-label="Local reflow preview">
            {isRecalculating ? (
              <div className="ui-state-box is-loading" role="status" aria-live="polite">
                <h3 className="ui-state-title">Recalculating local reflow surface...</h3>
                <p className="ui-state-desc">
                  Parsing semantic blocks and updating Range.getClientRects() line coordinates in browser memory.
                </p>
              </div>
            ) : isOverLimit ? (
              <div className="ui-state-box is-error" role="alert">
                <h3 className="ui-state-title">Passage exceeds local sandbox length limit</h3>
                <p className="ui-state-desc">
                  The pasted text is {charCount.toLocaleString()} characters, above the{' '}
                  {MAX_LOCAL_CHARS.toLocaleString()}-character cap used to keep Line Mode geometry responsive.
                </p>
                <button
                  type="button"
                  className="primary-dark-btn"
                  onClick={() => setRawText((prev) => prev.slice(0, MAX_LOCAL_CHARS))}
                >
                  Trim to {MAX_LOCAL_CHARS.toLocaleString()} Characters
                </button>
              </div>
            ) : trimmedLength === 0 ? (
              <div className="ui-state-box" role="status">
                <h3 className="ui-state-title">No passage in local sandbox yet</h3>
                <p className="ui-state-desc">
                  Paste your own text in the box above or load a synthetic everyday-service sample to inspect typography, themes, and Focus Mode.
                </p>
                <button
                  type="button"
                  className="primary-dark-btn"
                  onClick={() => triggerSampleLoad(DEFAULT_LAB_TEXT_ID)}
                >
                  Load Synthetic Sample Passage
                </button>
              </div>
            ) : (
              <ReflowReaderPane
                title="Local Sandbox Output"
                sourceLabel="In-memory local paste (zero server transmission)"
                documentCode="LOCAL-RAM"
                pipeline="local-paste-lab"
                blocks={parsedBlocks}
                profile={profile}
                onExitFocus={() => onUpdateField('focusMode', 'off')}
              />
            )}
          </section>
        </div>

        <aside className="bento-col-5" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ControlPanel
            profile={profile}
            activePresetId={activePresetId}
            storageAvailable={storageAvailable}
            onUpdateField={onUpdateField}
            onApplyPreset={onApplyPreset}
            onReset={onResetProfile}
            idPrefix="lab"
            compact
          />
          <WcagMonitorCard wcag={wcag} pipeline="local-paste-lab" />
        </aside>
      </div>
    </>
  );
}
