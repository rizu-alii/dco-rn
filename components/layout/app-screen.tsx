import { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/layout/app-header';
import { useAppTheme } from '@/providers/shell-context';

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  scrollable?: boolean;
  actionHref?: string;
  actionLabel?: string;
};

export function AppScreen({ title, subtitle, children, scrollable = true, actionHref, actionLabel }: Props) {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top', 'bottom']}>
      {scrollable ? (
        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          <AppHeader title={title} subtitle={subtitle} actionHref={actionHref} actionLabel={actionLabel} />
          {children}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingHorizontal: 20, paddingBottom: 32 }}>
          <AppHeader title={title} subtitle={subtitle} actionHref={actionHref} actionLabel={actionLabel} />
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

