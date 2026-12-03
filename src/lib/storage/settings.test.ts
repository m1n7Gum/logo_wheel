import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, loadSettings, NEWS_VERSION, saveSettings } from './settings';
import type { KeyValueStorage } from './wheelRepository';

function memoryStorage(initial?: object): KeyValueStorage {
  const map = new Map<string, string>();
  if (initial) map.set('gluecksrad.settings', JSON.stringify(initial));
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
  };
}

describe('settings', () => {
  it('shows fresh installs no news', () => {
    expect(loadSettings(memoryStorage())).toEqual({ ...DEFAULT_SETTINGS, seenNews: NEWS_VERSION });
  });

  it('marks news for existing users without touching their settings', () => {
    const stored = { themeId: 'cozy', muted: true, lastWheelId: 'w1', toolbarHidden: true };
    expect(loadSettings(memoryStorage(stored))).toEqual({ ...stored, seenNews: 0 });
  });

  it('remembers that the news has been seen', () => {
    const storage = memoryStorage({ themeId: 'cozy' });
    saveSettings({ ...loadSettings(storage), seenNews: NEWS_VERSION }, storage);
    expect(loadSettings(storage)).toMatchObject({ themeId: 'cozy', seenNews: NEWS_VERSION });
  });
});
