// Robust localStorage persistence for player state, world progression, objects, and robot AI memories

const STORAGE_KEY = 'mimic_save_v1';
const SETTINGS_KEY = 'mimic_settings_v1';

export const DEFAULT_SETTINGS = {
  mouseSensitivity: 1.0,
  fov: 72,
  headBob: true,
  bloom: true,
  volume: 0.65,
  quality: 'high', // 'high' | 'medium' | 'low'
  vignette: true,
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore quota or storage unavailability errors cleanly
  }
}

export function hasSavedGame() {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

export function saveGameState(snapshot) {
  try {
    const payload = {
      version: 1,
      savedAt: Date.now(),
      ...snapshot,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (err) {
    console.warn('MIMIC: Failed to save state:', err);
    return false;
  }
}

export function loadGameState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== 1) return null;
    return data;
  } catch (err) {
    console.warn('MIMIC: Failed to load saved state:', err);
    return null;
  }
}

export function clearGameState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore cleanly
  }
}
