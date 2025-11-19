import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme, useDrawer } from '@/providers/shell-context';

type Props = {
  title: string;
  subtitle?: string;
  rightAction?: ReactNode;
  actionHref?: string;
  actionLabel?: string;
};

export function AppHeader({ title, subtitle, rightAction, actionHref, actionLabel }: Props) {
  const { colors } = useAppTheme();
  const { toggleDrawer } = useDrawer();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-row items-center justify-between mb-5" style={{ paddingTop: Math.max(insets.top - 4, 12) }}>
      <View className="flex-row items-center flex-1">
        <Pressable
          onPress={toggleDrawer}
          className="mr-3 rounded-xl p-2.5"
          style={{ backgroundColor: colors.input }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="menu" size={20} color={colors.text} />
        </Pressable>
        <View className="flex-1">
          <Text className="text-xl font-space-semibold" style={{ color: colors.text, lineHeight: 28 }}>
            {title}
          </Text>
          {subtitle ? (
            <Text className="text-sm font-space mt-0.5" style={{ color: colors.subtleText, lineHeight: 18 }}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {rightAction ? (
        rightAction
      ) : actionHref ? (
        <Link href={actionHref} asChild>
          <Pressable className="rounded-xl px-3.5 py-2" style={{ backgroundColor: colors.accent }}>
            <Text className="text-xs font-space-semibold text-white">{actionLabel ?? 'View'}</Text>
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}

