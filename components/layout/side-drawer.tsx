import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { memo } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';

import { useAppTheme, useDrawer } from '@/providers/shell-context';

type Props = {
  translateX: Animated.Value;
};

const NAV_LINKS = [
  { icon: 'home-outline', label: 'Dashboard', href: '/' },
  { icon: 'document-text-outline', label: 'Submit Application', href: '/submit' },
  { icon: 'receipt-outline', label: 'Application Status', href: '/submit/status' },
  { icon: 'megaphone-outline', label: 'Announcements', href: '/announcements' },
  { icon: 'bar-chart-outline', label: 'Exam Status', href: '/exam-status' },
  { icon: 'chatbubble-ellipses-outline', label: 'AI Assistant', href: '/ai-assistant' },
];

export const SideDrawer = memo(({ translateX }: Props) => {
  const { colors, mode, toggleTheme } = useAppTheme();
  const { isOpen, closeDrawer } = useDrawer();

  return (
    <>
      {isOpen && (
        <Pressable
          onPress={closeDrawer}
          style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: '#00000099' }}
        />
      )}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          width: '78%',
          transform: [{ translateX }],
          backgroundColor: colors.card,
          paddingTop: 56,
          paddingHorizontal: 20,
          borderTopRightRadius: 32,
          borderBottomRightRadius: 32,
        }}
      >
        <View className="flex-row items-center gap-3 mb-8">
          <Image source={require('@/assets/images/logo.png')} style={{ width: 52, height: 52, borderRadius: 26 }} />
          <View>
            <Text className="text-lg font-space-semibold" style={{ color: colors.text }}>
              DCO Office
            </Text>
            <Text className="text-sm font-space" style={{ color: colors.subtleText }}>
              Empowering students & staff
            </Text>
          </View>
        </View>

        <View className="gap-3 flex-1">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} style={{ textDecorationLine: 'none' }} asChild onPress={closeDrawer}>
              <Pressable
                className="flex-row items-center rounded-2xl px-4 py-3"
                style={{ backgroundColor: mode === 'dark' ? '#1B243A' : '#EEF1FA' }}
              >
                <Ionicons name={link.icon as any} size={22} color={colors.accent} />
                <Text className="ml-3 text-base font-space-medium" style={{ color: colors.text }}>
                  {link.label}
                </Text>
              </Pressable>
            </Link>
          ))}
        </View>

        <View className="border-t mt-6 pt-6" style={{ borderColor: colors.border }}>
          <Pressable
            onPress={toggleTheme}
            className="flex-row items-center justify-between rounded-2xl px-4 py-3 mb-3"
            style={{ backgroundColor: mode === 'dark' ? '#1B243A' : '#EEF1FA' }}
          >
            <View className="flex-row items-center">
              <Ionicons name={mode === 'dark' ? 'moon' : 'sunny'} size={22} color={colors.accentSecondary} />
              <Text className="ml-3 text-base font-space-medium" style={{ color: colors.text }}>
                {mode === 'dark' ? 'Dark' : 'Light'} Mode
              </Text>
            </View>
            <Ionicons name="swap-vertical" size={20} color={colors.subtleText} />
          </Pressable>

          <Link href="mailto:dco.office@university.edu" asChild onPress={closeDrawer}>
            <Pressable className="flex-row items-center px-4 py-3 rounded-2xl" style={{ backgroundColor: colors.input }}>
              <Ionicons name="call-outline" size={20} color={colors.accentSecondary} />
              <View className="ml-3">
                <Text className="text-base font-space-medium" style={{ color: colors.text }}>
                  Contact DCO
                </Text>
                <Text className="text-xs font-space" style={{ color: colors.subtleText }}>
                  dco.office@university.edu
                </Text>
              </View>
            </Pressable>
          </Link>
          <Link href="https://github.com/dco-office/app" asChild onPress={closeDrawer}>
            <Pressable className="flex-row items-center px-4 py-3 rounded-2xl mt-3" style={{ backgroundColor: colors.input }}>
              <Ionicons name="code-slash-outline" size={20} color={colors.accentSecondary} />
              <View className="ml-3">
                <Text className="text-base font-space-medium" style={{ color: colors.text }}>
                  Developer Desk
                </Text>
                <Text className="text-xs font-space" style={{ color: colors.subtleText }}>
                  Built for DCO Automation
                </Text>
              </View>
            </Pressable>
          </Link>
        </View>
      </Animated.View>
    </>
  );
});

SideDrawer.displayName = 'SideDrawer';

