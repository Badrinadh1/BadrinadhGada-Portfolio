import { useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';

const pageColor: Record<Theme, string> = { dark: '#0C0C0C', light: '#DDE5DC' };
const listeners = new Set<() => void>();
let fadeTimer: number | undefined;

// index.html sets the attribute from the saved choice before React starts.
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add('theme-fade');
  window.clearTimeout(fadeTimer);
  fadeTimer = window.setTimeout(() => root.classList.remove('theme-fade'), 450);

  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColor[theme]);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked. The switch still works for this visit.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Shared by every toggle on the page, so they always agree. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme);
  return { theme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') };
}
