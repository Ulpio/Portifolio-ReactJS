import { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();
// 'theme' was written on every visit by the old site, so it is not a real
// choice; only 'theme-choice' (set by the toggle) pins the theme.
const STORAGE_KEY = 'theme-choice';
const isBrowser = typeof window !== 'undefined';
if (isBrowser) localStorage.removeItem('theme');
const media = () => window.matchMedia('(prefers-color-scheme: dark)');

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    if (!isBrowser) return false;
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? saved === 'dark' : media().matches;
  });

  // Only an explicit click pins the theme; until then follow the OS.
  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      return next;
    });
  };

  useEffect(() => {
    const mq = media();
    const onChange = (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) setDarkMode(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light-theme', 'dark-theme');
    root.classList.add(darkMode ? 'dark-theme' : 'light-theme');
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
