import { createContext, useContext } from 'react';

export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  card: string;
  muted: string;
  text: string;
  subtleText: string;
  border: string;
  accent: string;
  accentSecondary: string;
  success: string;
  warning: string;
  danger: string;
  input: string;
  chip: string;
};

export type ThemeContextValue = {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
};

export type DrawerContextValue = {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
};

export const ThemeContext = createContext<ThemeContextValue>({
  mode: 'light',
  colors: {
    background: '#F4F6FB',
    card: '#FFFFFF',
    muted: '#1F2937',
    text: '#0F172A',
    subtleText: '#475569',
    border: '#E2E8F0',
    accent: '#6C63FF',
    accentSecondary: '#24C8FF',
    success: '#2DD686',
    warning: '#FFB347',
    danger: '#FF5D73',
    input: '#E8EDF6',
    chip: '#E2E8F0',
  },
  toggleTheme: () => undefined,
  setTheme: () => undefined,
});

export const DrawerContext = createContext<DrawerContextValue>({
  isOpen: false,
  openDrawer: () => undefined,
  closeDrawer: () => undefined,
  toggleDrawer: () => undefined,
});

export const useAppTheme = () => useContext(ThemeContext);
export const useDrawer = () => useContext(DrawerContext);

