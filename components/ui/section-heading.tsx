import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { useAppTheme } from '@/providers/shell-context';

type Props = {
  title: string;
  action?: ReactNode;
  subtitle?: string;
};

export function SectionHeading({ title, action, subtitle }: Props) {
  const { colors } = useAppTheme();

  return (
    <View className="flex-row items-center justify-between mb-4">
      <View className="flex-1">
        <Text className="text-lg font-space-semibold" style={{ color: colors.text, lineHeight: 24 }}>
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-xs font-space mt-0.5" style={{ color: colors.subtleText, lineHeight: 16 }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {action}
    </View>
  );
}

