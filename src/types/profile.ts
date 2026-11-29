export type ReaderFontFamily = 'Arial' | 'Verdana' | 'Lexend' | 'OpenDyslexic';

export type ReadingThemePreset =
  | 'warm-cream'
  | 'soft-peach'
  | 'high-contrast-light'
  | 'soft-dark';

export type FocusMode = 'off' | 'line' | 'paragraph';

export type PresetId = 'dyslexia-spacing' | 'adhd-focus' | 'warm-low-glare' | 'custom';

export type ActivePipelineId =
  | 'pipeline-a-html'
  | 'pipeline-b-pdf'
  | 'module-5-fallback'
  | 'local-paste-lab';

// Matches Proposal Section 4.3 and chrome.storage.local 1:1 mapping.
export interface ReadingProfile {
  fontFamily: ReaderFontFamily;
  fontSizePx: number;
  letterSpacingEm: number;
  wordSpacingEm: number;
  lineHeight: number;
  paragraphSpacingEm: number;
  maxWidthCh: number;
  themePreset: ReadingThemePreset;
  focusMode: FocusMode;
  dimOpacity: number;
}

export interface PresetDefinition {
  id: Exclude<PresetId, 'custom'>;
  name: string;
  shortGoal: string;
  evidenceRef: string;
  profile: ReadingProfile;
}

export interface ThemeOption {
  id: ReadingThemePreset;
  label: string;
  bgHex: string;
  fgHex: string;
  contrastLabel: string;
}

export interface WcagCheckItem {
  id: 'lineHeight' | 'paragraphSpacingEm' | 'letterSpacingEm' | 'wordSpacingEm' | 'maxWidthCh';
  label: string;
  requirement: string;
  currentDisplay: string;
  passed: boolean;
  ratioPercent: number;
  standard: 'WCAG 1.4.12' | 'BDA 2023';
}

export interface WcagValidationResult {
  checks: WcagCheckItem[];
  wcagPassCount: number;
  wcagTotal: number;
  allWcagPass: boolean;
  bdaOptimalWidth: boolean;
  themeContrastLabel: string;
}
