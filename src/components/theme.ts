'use client';

import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';
const key = 'yuyodev-theme';
const eventName = 'yuyodev:theme';

function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  return () => window.removeEventListener(eventName, callback);
}
function snapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}
function serverSnapshot(): Theme { return 'light'; }
export function useTheme() { return useSyncExternalStore(subscribe, snapshot, serverSnapshot); }
export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(key, theme); } catch { /* Preference still works for this page. */ }
  window.dispatchEvent(new Event(eventName));
}
