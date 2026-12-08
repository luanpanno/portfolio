import { createContext, useContext, useSyncExternalStore } from 'react';

import { darkTheme, lightTheme, Theme } from '@assets/styles/theme';

type ThemeContextType = {
  isDarkMode: boolean;
  toggleTheme: () => void;
  theme: Theme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const THEME_STORAGE_KEY = 'theme';
const THEME_CHANGE_EVENT = 'theme-change';

const readStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
};

const getStoredTheme = () => {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  // Dark is the default; the visitor's own choice is stored and wins.
  return readStoredTheme() === 'light' ? 'light' : 'dark';
};

const subscribeToTheme = (callback: () => void) => {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleChange = () => callback();

  window.addEventListener('storage', handleChange);
  window.addEventListener(THEME_CHANGE_EVENT, handleChange);

  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(THEME_CHANGE_EVENT, handleChange);
  };
};

const getThemeSnapshot = () => {
  if (typeof window === 'undefined') {
    return true;
  }

  return getStoredTheme() === 'dark';
};

// The server has no stored choice, so it renders the default dark theme.
const getServerThemeSnapshot = () => true;

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const isDarkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const toggleTheme = () => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? 'light' : 'dark');
    } catch {
      return;
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
