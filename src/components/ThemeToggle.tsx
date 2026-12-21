'use client';

import { useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

const getTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

// The theme lives on <html data-theme>; watch it so every toggle stays in sync.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};

export default function ThemeToggle() {
  // null on the server: it can't know the visitor's theme
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);

  const toggle = () => {
    const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  return (
    <button
      id="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={theme ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme` : 'Toggle color theme'}
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
