import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  FocusMode,
  PresetId,
  ReaderFontFamily,
  ReadingProfile,
  ReadingThemePreset,
} from '../types/profile';
import {
  DEFAULT_READING_PROFILE,
  EVIDENCE_PRESETS,
  getPresetDisplayName,
  matchPresetId,
  PROFILE_BOUNDS,
} from '../lib/presets';
import { validateWcagProfile } from '../lib/wcagValidator';

const STORAGE_KEY = 'fokuslexia:reading-profile:v1';

const VALID_FONTS: ReaderFontFamily[] = ['Arial', 'Verdana', 'Lexend', 'OpenDyslexic'];
const VALID_THEMES: ReadingThemePreset[] = [
  'warm-cream',
  'soft-peach',
  'high-contrast-light',
  'soft-dark',
];
const VALID_FOCUS: FocusMode[] = ['off', 'line', 'paragraph'];

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || Number.isNaN(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

function sanitizeProfile(raw: unknown): ReadingProfile {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_READING_PROFILE };
  }
  const input = raw as Record<string, unknown>;
  const fontFamily = VALID_FONTS.includes(input.fontFamily as ReaderFontFamily)
    ? (input.fontFamily as ReaderFontFamily)
    : DEFAULT_READING_PROFILE.fontFamily;
  const themePreset = VALID_THEMES.includes(input.themePreset as ReadingThemePreset)
    ? (input.themePreset as ReadingThemePreset)
    : DEFAULT_READING_PROFILE.themePreset;
  const focusMode = VALID_FOCUS.includes(input.focusMode as FocusMode)
    ? (input.focusMode as FocusMode)
    : DEFAULT_READING_PROFILE.focusMode;

  return {
    fontFamily,
    fontSizePx: clamp(
      input.fontSizePx,
      PROFILE_BOUNDS.fontSizePx.min,
      PROFILE_BOUNDS.fontSizePx.max,
      DEFAULT_READING_PROFILE.fontSizePx
    ),
    letterSpacingEm: clamp(
      input.letterSpacingEm,
      PROFILE_BOUNDS.letterSpacingEm.min,
      PROFILE_BOUNDS.letterSpacingEm.max,
      DEFAULT_READING_PROFILE.letterSpacingEm
    ),
    wordSpacingEm: clamp(
      input.wordSpacingEm,
      PROFILE_BOUNDS.wordSpacingEm.min,
      PROFILE_BOUNDS.wordSpacingEm.max,
      DEFAULT_READING_PROFILE.wordSpacingEm
    ),
    lineHeight: clamp(
      input.lineHeight,
      PROFILE_BOUNDS.lineHeight.min,
      PROFILE_BOUNDS.lineHeight.max,
      DEFAULT_READING_PROFILE.lineHeight
    ),
    paragraphSpacingEm: clamp(
      input.paragraphSpacingEm,
      PROFILE_BOUNDS.paragraphSpacingEm.min,
      PROFILE_BOUNDS.paragraphSpacingEm.max,
      DEFAULT_READING_PROFILE.paragraphSpacingEm
    ),
    maxWidthCh: clamp(
      input.maxWidthCh,
      PROFILE_BOUNDS.maxWidthCh.min,
      PROFILE_BOUNDS.maxWidthCh.max,
      DEFAULT_READING_PROFILE.maxWidthCh
    ),
    themePreset,
    focusMode,
    dimOpacity: clamp(
      input.dimOpacity,
      PROFILE_BOUNDS.dimOpacity.min,
      PROFILE_BOUNDS.dimOpacity.max,
      DEFAULT_READING_PROFILE.dimOpacity
    ),
  };
}

function loadStoredProfile(): { profile: ReadingProfile; storageAvailable: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { profile: { ...DEFAULT_READING_PROFILE }, storageAvailable: true };
    }
    return { profile: sanitizeProfile(JSON.parse(raw)), storageAvailable: true };
  } catch {
    return { profile: { ...DEFAULT_READING_PROFILE }, storageAvailable: false };
  }
}

export function useReadingProfile() {
  const initial = useMemo(() => loadStoredProfile(), []);
  const [profile, setProfile] = useState<ReadingProfile>(initial.profile);
  const [storageAvailable, setStorageAvailable] = useState<boolean>(initial.storageAvailable);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [profile]);

  const updateField = useCallback(
    <K extends keyof ReadingProfile>(key: K, value: ReadingProfile[K]) => {
      setProfile((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const applyPreset = useCallback((presetId: Exclude<PresetId, 'custom'>) => {
    const preset = EVIDENCE_PRESETS.find((item) => item.id === presetId);
    if (preset) {
      setProfile({ ...preset.profile });
    }
  }, []);

  const resetProfile = useCallback(() => {
    setProfile({ ...DEFAULT_READING_PROFILE });
  }, []);

  const activePresetId = useMemo(() => matchPresetId(profile), [profile]);
  const activePresetLabel = useMemo(() => getPresetDisplayName(activePresetId), [activePresetId]);
  const wcag = useMemo(() => validateWcagProfile(profile), [profile]);

  return {
    profile,
    activePresetId,
    activePresetLabel,
    wcag,
    storageAvailable,
    updateField,
    applyPreset,
    resetProfile,
  };
}
