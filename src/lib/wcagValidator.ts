import type { ReadingProfile, WcagCheckItem, WcagValidationResult } from '../types/profile';
import { getThemeOption, PROFILE_BOUNDS } from './presets';

// Floors defined by WCAG 2.2 SC 1.4.12 (Text Spacing) and BDA 2023 line width guidance.
export const WCAG_FLOORS = {
  lineHeight: 1.5,
  paragraphSpacingEm: 2.0,
  letterSpacingEm: 0.12,
  wordSpacingEm: 0.16,
  bdaWidthMinCh: 60,
  bdaWidthMaxCh: 70,
} as const;

function toPercent(value: number, min: number, max: number): number {
  const clamped = Math.max(min, Math.min(max, value));
  return Math.round(((clamped - min) / (max - min)) * 100);
}

export function validateWcagProfile(profile: ReadingProfile): WcagValidationResult {
  const linePassed = profile.lineHeight + 0.0001 >= WCAG_FLOORS.lineHeight;
  const paragraphPassed = profile.paragraphSpacingEm + 0.0001 >= WCAG_FLOORS.paragraphSpacingEm;
  const letterPassed = profile.letterSpacingEm + 0.0001 >= WCAG_FLOORS.letterSpacingEm;
  const wordPassed = profile.wordSpacingEm + 0.0001 >= WCAG_FLOORS.wordSpacingEm;
  const bdaOptimalWidth =
    profile.maxWidthCh >= WCAG_FLOORS.bdaWidthMinCh &&
    profile.maxWidthCh <= WCAG_FLOORS.bdaWidthMaxCh;

  const checks: WcagCheckItem[] = [
    {
      id: 'lineHeight',
      label: 'Line Height',
      requirement: '>= 1.5x',
      currentDisplay: `${profile.lineHeight.toFixed(2)}x`,
      passed: linePassed,
      ratioPercent: toPercent(
        profile.lineHeight,
        PROFILE_BOUNDS.lineHeight.min,
        PROFILE_BOUNDS.lineHeight.max
      ),
      standard: 'WCAG 1.4.12',
    },
    {
      id: 'paragraphSpacingEm',
      label: 'Paragraph Spacing',
      requirement: '>= 2.0em',
      currentDisplay: `${profile.paragraphSpacingEm.toFixed(1)}em`,
      passed: paragraphPassed,
      ratioPercent: toPercent(
        profile.paragraphSpacingEm,
        PROFILE_BOUNDS.paragraphSpacingEm.min,
        PROFILE_BOUNDS.paragraphSpacingEm.max
      ),
      standard: 'WCAG 1.4.12',
    },
    {
      id: 'letterSpacingEm',
      label: 'Letter Spacing',
      requirement: '>= 0.12em',
      currentDisplay: `${profile.letterSpacingEm.toFixed(2)}em`,
      passed: letterPassed,
      ratioPercent: toPercent(
        profile.letterSpacingEm,
        PROFILE_BOUNDS.letterSpacingEm.min,
        PROFILE_BOUNDS.letterSpacingEm.max
      ),
      standard: 'WCAG 1.4.12',
    },
    {
      id: 'wordSpacingEm',
      label: 'Word Spacing',
      requirement: '>= 0.16em',
      currentDisplay: `${profile.wordSpacingEm.toFixed(2)}em`,
      passed: wordPassed,
      ratioPercent: toPercent(
        profile.wordSpacingEm,
        PROFILE_BOUNDS.wordSpacingEm.min,
        PROFILE_BOUNDS.wordSpacingEm.max
      ),
      standard: 'WCAG 1.4.12',
    },
    {
      id: 'maxWidthCh',
      label: 'Column Width',
      requirement: '60-70ch optimal',
      currentDisplay: `${profile.maxWidthCh}ch`,
      passed: bdaOptimalWidth,
      ratioPercent: toPercent(
        profile.maxWidthCh,
        PROFILE_BOUNDS.maxWidthCh.min,
        PROFILE_BOUNDS.maxWidthCh.max
      ),
      standard: 'BDA 2023',
    },
  ];

  const wcagOnly = checks.filter((item) => item.standard === 'WCAG 1.4.12');
  const wcagPassCount = wcagOnly.filter((item) => item.passed).length;

  return {
    checks,
    wcagPassCount,
    wcagTotal: wcagOnly.length,
    allWcagPass: wcagPassCount === wcagOnly.length,
    bdaOptimalWidth,
    themeContrastLabel: getThemeOption(profile.themePreset).contrastLabel,
  };
}
