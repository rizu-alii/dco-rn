import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Animated, Dimensions, useColorScheme, View } from 'react-native';

import { SideDrawer } from '@/components/layout/side-drawer';
import { DrawerContext, ThemeContext, type ThemeColors, type ThemeMode } from '@/providers/shell-context';

const { width } = Dimensions.get('window');

const COLOR_SYSTEM: Record<ThemeMode, ThemeColors> = {
  light: {
    background: '#F4F6FB',
    card: '#FFFFFF',
    muted: '#0F172A',
    text: '#0F172A',
    subtleText: '#475569',
    border: '#E2E8F0',
    accent: '#6C63FF',
    accentSecondary: '#24C8FF',
    success: '#2DD686',
    warning: '#FFB347',
    danger: '#FF5D73',
    input: '#E7ECF7',
    chip: '#E2E8F0',
  },
  dark: {
    background: '#050B16',
    card: '#10172B',
    muted: '#E2E8F0',
    text: '#F8FAFC',
    subtleText: '#A0AEC0',
    border: '#1E293B',
    accent: '#8B7CFF',
    accentSecondary: '#24C8FF',
    success: '#30E0A1',
    warning: '#FFC857',
    danger: '#FF6B6B',
    input: '#1E2438',
    chip: '#1F2937',
  },
};

type Props = {
  children: ReactNode;
};

export function AppShellProvider({ children }: Props) {
  const systemPreference = useColorScheme() ?? 'light';
  const [mode, setMode] = useState<ThemeMode>(systemPreference);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const colors = useMemo(() => COLOR_SYSTEM[mode], [mode]);
  const drawerTranslateX = useRef(new Animated.Value(-width)).current;

  useEffect(() => {
    Animated.spring(drawerTranslateX, {
      toValue: isDrawerOpen ? 0 : -width,
      useNativeDriver: true,
      damping: 20,
      stiffness: 180,
      mass: 0.7,
    }).start();
  }, [drawerTranslateX, isDrawerOpen]);

  const toggleTheme = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme, setTheme: setMode }}>
      <DrawerContext.Provider value={{ isOpen: isDrawerOpen, openDrawer, closeDrawer, toggleDrawer }}>
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
          {children}
          <SideDrawer translateX={drawerTranslateX} />
        </View>
      </DrawerContext.Provider>
    </ThemeContext.Provider>
  );
}

