import type { CSSProperties } from 'react';
import type {
  PresetDefinition,
  PresetId,
  ReaderFontFamily,
  ReadingProfile,
  ReadingThemePreset,
  ThemeOption,
} from '../types/profile';

export const PROFILE_BOUNDS = {
  fontSizePx: { min: 14, max: 24, step: 1 },
  letterSpacingEm: { min: 0, max: 0.25, step: 0.01 },
  wordSpacingEm: { min: 0, max: 0.4, step: 0.02 },
  lineHeight: { min: 1.2, max: 2.2, step: 0.05 },
  paragraphSpacingEm: { min: 1.0, max: 2.5, step: 0.1 },
  maxWidthCh: { min: 55, max: 75, step: 1 },
  dimOpacity: { min: 0.15, max: 0.55, step: 0.05 },
} as const;

export const FONT_OPTIONS: { id: ReaderFontFamily; label: string; stack: string; note: string }[] = [
  {
    id: 'Lexend',
    label: 'Lexend (Bundled OFL)',
    stack: "'Lexend', Arial, sans-serif",
    note: 'Designed to reduce visual crowding',
  },
  {
    id: 'OpenDyslexic',
    label: 'OpenDyslexic (Bundled OFL)',
    stack: "'OpenDyslexic', Arial, sans-serif",
    note: 'Weighted bottoms for letter stability',
  },
  {
    id: 'Arial',
    label: 'Arial (System)',
    stack: 'Arial, Helvetica, sans-serif',
    note: 'Clean familiar sans-serif',
  },
  {
    id: 'Verdana',
    label: 'Verdana (System)',
    stack: 'Verdana, Geneva, sans-serif',
    note: 'Wide x-height and open counters',
  },
];

export const READING_THEMES: ThemeOption[] = [
  {
    id: 'warm-cream',
    label: 'Warm Cream',
    bgHex: '#FBF7EE',
    fgHex: '#1E1D1A',
    contrastLabel: '15.8:1 AAA',
  },
  {
    id: 'soft-peach',
    label: 'Soft Peach',
    bgHex: '#FDEEE2',
    fgHex: '#1F1B18',
    contrastLabel: '15.1:1 AAA',
  },
  {
    id: 'high-contrast-light',
    label: 'High Contrast',
    bgHex: '#FFFFFF',
    fgHex: '#111111',
    contrastLabel: '18.9:1 AAA',
  },
  {
    id: 'soft-dark',
    label: 'Soft Dark',
    bgHex: '#1E1F24',
    fgHex: '#EAECEF',
    contrastLabel: '13.9:1 AAA',
  },
];

export const EVIDENCE_PRESETS: PresetDefinition[] = [
  {
    id: 'dyslexia-spacing',
    name: 'Dyslexia Spacing',
    shortGoal: 'Wide letter and word cadence on warm paper',
    evidenceRef: 'WCAG 1.4.12 + BDA 2023',
    profile: {
      fontFamily: 'Lexend',
      fontSizePx: 18,
      letterSpacingEm: 0.14,
      wordSpacingEm: 0.2,
      lineHeight: 1.6,
      paragraphSpacingEm: 2.0,
      maxWidthCh: 65,
      themePreset: 'warm-cream',
      focusMode: 'off',
      dimOpacity: 0.25,
    },
  },
  {
    id: 'adhd-focus',
    name: 'ADHD Focus',
    shortGoal: 'Active paragraph spotlight with dimmed surroundings',
    evidenceRef: 'WCAG 1.4.12 + Visual Anchoring',
    profile: {
      fontFamily: 'Lexend',
      fontSizePx: 18,
      letterSpacingEm: 0.12,
      wordSpacingEm: 0.16,
      lineHeight: 1.5,
      paragraphSpacingEm: 2.0,
      maxWidthCh: 62,
      themePreset: 'warm-cream',
      focusMode: 'paragraph',
      dimOpacity: 0.25,
    },
  },
  {
    id: 'warm-low-glare',
    name: 'Warm Low-Glare',
    shortGoal: 'Reduced white-screen glare with wide Verdana counters',
    evidenceRef: 'Rello & Bigham, 2017',
    profile: {
      fontFamily: 'Verdana',
      fontSizePx: 19,
      letterSpacingEm: 0.12,
      wordSpacingEm: 0.18,
      lineHeight: 1.65,
      paragraphSpacingEm: 2.0,
      maxWidthCh: 68,
      themePreset: 'soft-peach',
      focusMode: 'off',
      dimOpacity: 0.25,
    },
  },
];

export const DEFAULT_READING_PROFILE: ReadingProfile = {
  ...EVIDENCE_PRESETS[0].profile,
};

export function getFontStack(fontFamily: ReaderFontFamily): string {
  const match = FONT_OPTIONS.find((item) => item.id === fontFamily);
  return match ? match.stack : FONT_OPTIONS[0].stack;
}

export function getThemeOption(themePreset: ReadingThemePreset): ThemeOption {
  const match = READING_THEMES.find((item) => item.id === themePreset);
  return match ?? READING_THEMES[0];
}

function nearlyEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.001;
}

export function matchPresetId(profile: ReadingProfile): PresetId {
  for (const preset of EVIDENCE_PRESETS) {
    const target = preset.profile;
    const isSame =
      profile.fontFamily === target.fontFamily &&
      nearlyEqual(profile.fontSizePx, target.fontSizePx) &&
      nearlyEqual(profile.letterSpacingEm, target.letterSpacingEm) &&
      nearlyEqual(profile.wordSpacingEm, target.wordSpacingEm) &&
      nearlyEqual(profile.lineHeight, target.lineHeight) &&
      nearlyEqual(profile.paragraphSpacingEm, target.paragraphSpacingEm) &&
      nearlyEqual(profile.maxWidthCh, target.maxWidthCh) &&
      profile.themePreset === target.themePreset &&
      profile.focusMode === target.focusMode &&
      nearlyEqual(profile.dimOpacity, target.dimOpacity);

    if (isSame) {
      return preset.id;
    }
  }
  return 'custom';
}

export function getPresetDisplayName(presetId: PresetId): string {
  const found = EVIDENCE_PRESETS.find((preset) => preset.id === presetId);
  return found ? found.name : 'Custom Profile';
}

export function profileToSurfaceStyle(profile: ReadingProfile): CSSProperties {
  return {
    '--fx-font-family': getFontStack(profile.fontFamily),
    '--fx-font-size': `${profile.fontSizePx}px`,
    '--fx-letter-spacing': `${profile.letterSpacingEm.toFixed(2)}em`,
    '--fx-word-spacing': `${profile.wordSpacingEm.toFixed(2)}em`,
    '--fx-line-height': `${profile.lineHeight.toFixed(2)}`,
    '--fx-paragraph-spacing': `${profile.paragraphSpacingEm.toFixed(1)}em`,
    '--fx-max-width-ch': `${profile.maxWidthCh}ch`,
    '--fx-dim-opacity': `${profile.dimOpacity.toFixed(2)}`,
  } as CSSProperties;
}
