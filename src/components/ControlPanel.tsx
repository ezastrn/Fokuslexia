import type { CSSProperties } from 'react';
import type { FocusMode, PresetId, ReaderFontFamily, ReadingProfile } from '../types/profile';
import {
  EVIDENCE_PRESETS,
  FONT_OPTIONS,
  PROFILE_BOUNDS,
  READING_THEMES,
} from '../lib/presets';
import { WCAG_FLOORS } from '../lib/wcagValidator';
import { FocusTargetIcon, ResetIcon, SlidersIcon } from './Icons';

interface ControlPanelProps {
  profile: ReadingProfile;
  activePresetId: PresetId;
  storageAvailable: boolean;
  onUpdateField: <K extends keyof ReadingProfile>(key: K, value: ReadingProfile[K]) => void;
  onApplyPreset: (presetId: Exclude<PresetId, 'custom'>) => void;
  onReset: () => void;
  idPrefix?: string;
  compact?: boolean;
}

const FOCUS_OPTIONS: { id: FocusMode; label: string }[] = [
  { id: 'off', label: 'Off' },
  { id: 'line', label: 'Line' },
  { id: 'paragraph', label: 'Paragraph' },
];

function sliderFillStyle(value: number, min: number, max: number): CSSProperties {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  return { '--slider-pct': `${pct.toFixed(1)}%` } as CSSProperties;
}

export function ControlPanel({
  profile,
  activePresetId,
  storageAvailable,
  onUpdateField,
  onApplyPreset,
  onReset,
  idPrefix = 'ctrl',
  compact = true,
}: ControlPanelProps) {
  const activePresetDef = EVIDENCE_PRESETS.find((item) => item.id === activePresetId);

  return (
    <section className="bento-card" aria-labelledby={`${idPrefix}-controls-heading`}>
      <div className="card-header">
        <div className="card-title-group">
          <span className="card-icon-badge" aria-hidden="true">
            <SlidersIcon />
          </span>
          <div>
            <h2 id={`${idPrefix}-controls-heading`} className="card-title">
              Reading Profile
            </h2>
            <p className="card-subtitle">
              {storageAvailable
                ? 'Local profile · chrome.storage.local'
                : 'Session RAM active (storage restricted)'}
            </p>
          </div>
        </div>
        <button type="button" className="reset-link-btn" onClick={onReset}>
          <ResetIcon width={14} height={14} />
          <span>Reset</span>
        </button>
      </div>

      <div className="control-section">
        <div className="control-section-header">
          <h3 className="control-section-label">One-Click Evidence Presets</h3>
          {activePresetId === 'custom' ? (
            <span className="micro-badge micro-badge-neutral">Custom</span>
          ) : null}
        </div>
        <div className="preset-row" role="group" aria-label="Evidence-based reading presets">
          {EVIDENCE_PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn ${isSelected ? 'is-active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onApplyPreset(preset.id)}
              >
                {preset.name}
              </button>
            );
          })}
        </div>
        <p className="preset-evidence-note">
          {activePresetDef
            ? `${activePresetDef.shortGoal} (${activePresetDef.evidenceRef}).`
            : 'Custom profile tuned manually; WCAG 1.4.12 monitor updates live.'}
        </p>
      </div>

      <div className="control-section">
        <div className="control-section-header">
          <h3 className="control-section-label">
            <FocusTargetIcon width={14} height={14} />
            <span>Focus Mode</span>
          </h3>
          <span className="control-section-state">
            {profile.focusMode === 'off'
              ? 'Inactive'
              : profile.focusMode === 'line'
                ? 'Line Spotlight'
                : 'Paragraph Spotlight'}
          </span>
        </div>

        <div className="focus-mode-row" role="group" aria-label="Focus mode selection">
          {FOCUS_OPTIONS.map((option) => {
            const isActive = profile.focusMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`focus-mode-btn ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onUpdateField('focusMode', option.id)}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {profile.focusMode !== 'off' ? (
          <div className="slider-control slider-control-spaced">
            <div className="slider-meta">
              <label htmlFor={`${idPrefix}-dim-opacity`} className="slider-label">
                Inactive Block Opacity
              </label>
              <span className="slider-value tabular-nums">
                {Math.round(profile.dimOpacity * 100)}%
              </span>
            </div>
            <input
              id={`${idPrefix}-dim-opacity`}
              type="range"
              className="range-input is-lavender"
              style={sliderFillStyle(
                profile.dimOpacity,
                PROFILE_BOUNDS.dimOpacity.min,
                PROFILE_BOUNDS.dimOpacity.max
              )}
              min={PROFILE_BOUNDS.dimOpacity.min}
              max={PROFILE_BOUNDS.dimOpacity.max}
              step={PROFILE_BOUNDS.dimOpacity.step}
              value={profile.dimOpacity}
              onChange={(event) => onUpdateField('dimOpacity', Number(event.target.value))}
            />
          </div>
        ) : null}
      </div>

      <div className="control-section">
        <h3 className="control-section-label">Typography &amp; WCAG Spacing</h3>

        <div className="slider-control">
          <label htmlFor={`${idPrefix}-font-family`} className="slider-label">
            Reader Typeface
          </label>
          <select
            id={`${idPrefix}-font-family`}
            className="select-field"
            value={profile.fontFamily}
            onChange={(event) =>
              onUpdateField('fontFamily', event.target.value as ReaderFontFamily)
            }
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font.id} value={font.id}>
                {font.label}
              </option>
            ))}
          </select>
        </div>

        <div className={`slider-grid ${compact ? '' : 'is-single-col'}`}>
          <div className="slider-control">
            <div className="slider-meta">
              <span className="slider-label-group">
                <label htmlFor={`${idPrefix}-font-size`} className="slider-label">
                  Font Size
                </label>
              </span>
              <span className="slider-value tabular-nums">{profile.fontSizePx}px</span>
            </div>
            <input
              id={`${idPrefix}-font-size`}
              type="range"
              className="range-input"
              style={sliderFillStyle(
                profile.fontSizePx,
                PROFILE_BOUNDS.fontSizePx.min,
                PROFILE_BOUNDS.fontSizePx.max
              )}
              min={PROFILE_BOUNDS.fontSizePx.min}
              max={PROFILE_BOUNDS.fontSizePx.max}
              step={PROFILE_BOUNDS.fontSizePx.step}
              value={profile.fontSizePx}
              onChange={(event) => onUpdateField('fontSizePx', Number(event.target.value))}
            />
          </div>

          <div className="slider-control">
            <div className="slider-meta">
              <span className="slider-label-group">
                <label htmlFor={`${idPrefix}-line-height`} className="slider-label">
                  Line Height
                </label>
                <span className="slider-floor-inline tabular-nums">&gt;=1.5x</span>
              </span>
              <span
                className={`slider-value tabular-nums ${
                  profile.lineHeight + 0.0001 < WCAG_FLOORS.lineHeight ? 'is-below-floor' : ''
                }`}
              >
                {profile.lineHeight.toFixed(2)}x
              </span>
            </div>
            <input
              id={`${idPrefix}-line-height`}
              type="range"
              className="range-input"
              style={sliderFillStyle(
                profile.lineHeight,
                PROFILE_BOUNDS.lineHeight.min,
                PROFILE_BOUNDS.lineHeight.max
              )}
              min={PROFILE_BOUNDS.lineHeight.min}
              max={PROFILE_BOUNDS.lineHeight.max}
              step={PROFILE_BOUNDS.lineHeight.step}
              value={profile.lineHeight}
              onChange={(event) => onUpdateField('lineHeight', Number(event.target.value))}
            />
          </div>

          <div className="slider-control">
            <div className="slider-meta">
              <span className="slider-label-group">
                <label htmlFor={`${idPrefix}-letter-spacing`} className="slider-label">
                  Letter
                </label>
                <span className="slider-floor-inline tabular-nums">&gt;=0.12em</span>
              </span>
              <span
                className={`slider-value tabular-nums ${
                  profile.letterSpacingEm + 0.0001 < WCAG_FLOORS.letterSpacingEm
                    ? 'is-below-floor'
                    : ''
                }`}
              >
                {profile.letterSpacingEm.toFixed(2)}em
              </span>
            </div>
            <input
              id={`${idPrefix}-letter-spacing`}
              type="range"
              className="range-input"
              style={sliderFillStyle(
                profile.letterSpacingEm,
                PROFILE_BOUNDS.letterSpacingEm.min,
                PROFILE_BOUNDS.letterSpacingEm.max
              )}
              min={PROFILE_BOUNDS.letterSpacingEm.min}
              max={PROFILE_BOUNDS.letterSpacingEm.max}
              step={PROFILE_BOUNDS.letterSpacingEm.step}
              value={profile.letterSpacingEm}
              onChange={(event) => onUpdateField('letterSpacingEm', Number(event.target.value))}
            />
          </div>

          <div className="slider-control">
            <div className="slider-meta">
              <span className="slider-label-group">
                <label htmlFor={`${idPrefix}-word-spacing`} className="slider-label">
                  Word
                </label>
                <span className="slider-floor-inline tabular-nums">&gt;=0.16em</span>
              </span>
              <span
                className={`slider-value tabular-nums ${
                  profile.wordSpacingEm + 0.0001 < WCAG_FLOORS.wordSpacingEm
                    ? 'is-below-floor'
                    : ''
                }`}
              >
                {profile.wordSpacingEm.toFixed(2)}em
              </span>
            </div>
            <input
              id={`${idPrefix}-word-spacing`}
              type="range"
              className="range-input"
              style={sliderFillStyle(
                profile.wordSpacingEm,
                PROFILE_BOUNDS.wordSpacingEm.min,
                PROFILE_BOUNDS.wordSpacingEm.max
              )}
              min={PROFILE_BOUNDS.wordSpacingEm.min}
              max={PROFILE_BOUNDS.wordSpacingEm.max}
              step={PROFILE_BOUNDS.wordSpacingEm.step}
              value={profile.wordSpacingEm}
              onChange={(event) => onUpdateField('wordSpacingEm', Number(event.target.value))}
            />
          </div>

          <div className="slider-control">
            <div className="slider-meta">
              <span className="slider-label-group">
                <label
                  htmlFor={`${idPrefix}-paragraph-spacing`}
                  className="slider-label"
                  title="Paragraph Spacing"
                >
                  Para Gap
                </label>
                <span className="slider-floor-inline tabular-nums">&gt;=2.0em</span>
              </span>
              <span
                className={`slider-value tabular-nums ${
                  profile.paragraphSpacingEm + 0.0001 < WCAG_FLOORS.paragraphSpacingEm
                    ? 'is-below-floor'
                    : ''
                }`}
              >
                {profile.paragraphSpacingEm.toFixed(1)}em
              </span>
            </div>
            <input
              id={`${idPrefix}-paragraph-spacing`}
              type="range"
              className="range-input"
              style={sliderFillStyle(
                profile.paragraphSpacingEm,
                PROFILE_BOUNDS.paragraphSpacingEm.min,
                PROFILE_BOUNDS.paragraphSpacingEm.max
              )}
              min={PROFILE_BOUNDS.paragraphSpacingEm.min}
              max={PROFILE_BOUNDS.paragraphSpacingEm.max}
              step={PROFILE_BOUNDS.paragraphSpacingEm.step}
              value={profile.paragraphSpacingEm}
              onChange={(event) => onUpdateField('paragraphSpacingEm', Number(event.target.value))}
            />
          </div>

          <div className="slider-control">
            <div className="slider-meta">
              <span className="slider-label-group">
                <label htmlFor={`${idPrefix}-max-width`} className="slider-label">
                  Width
                </label>
                <span className="slider-floor-inline tabular-nums">60-70ch</span>
              </span>
              <span className="slider-value tabular-nums">{profile.maxWidthCh}ch</span>
            </div>
            <input
              id={`${idPrefix}-max-width`}
              type="range"
              className="range-input"
              style={sliderFillStyle(
                profile.maxWidthCh,
                PROFILE_BOUNDS.maxWidthCh.min,
                PROFILE_BOUNDS.maxWidthCh.max
              )}
              min={PROFILE_BOUNDS.maxWidthCh.min}
              max={PROFILE_BOUNDS.maxWidthCh.max}
              step={PROFILE_BOUNDS.maxWidthCh.step}
              value={profile.maxWidthCh}
              onChange={(event) => onUpdateField('maxWidthCh', Number(event.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="control-section">
        <h3 className="control-section-label">Reading Surface Theme</h3>
        <div className="theme-grid" role="group" aria-label="Reading surface color themes">
          {READING_THEMES.map((theme) => {
            const isSelected = profile.themePreset === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                className={`theme-swatch-btn ${isSelected ? 'is-active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onUpdateField('themePreset', theme.id)}
              >
                <span
                  className="theme-swatch-chip"
                  style={{ backgroundColor: theme.bgHex, color: theme.fgHex }}
                  aria-hidden="true"
                >
                  Aa
                </span>
                <span>{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
