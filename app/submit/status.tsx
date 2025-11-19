import { Text, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { SectionHeading } from '@/components/ui/section-heading';
import { submittedApplications } from '@/data/mock-data';
import type { ThemeColors } from '@/providers/shell-context';
import { useAppTheme } from '@/providers/shell-context';

const statusColor = (status: string, colors: ThemeColors) => {
  switch (status) {
    case 'Approved':
      return colors.success;
    case 'Pending':
      return colors.warning;
    default:
      return colors.danger;
  }
};

export default function SubmittedStatusScreen() {
  const { colors } = useAppTheme();

  return (
    <AppScreen title="Submitted Applications" subtitle="Track progress & decisions" actionHref="/submit" actionLabel="New Application">
      <SectionHeading title="Live Status Feed" />
      <View className="gap-5">
        {submittedApplications.map((app, index) => (
          <View key={app.id} className="rounded-3xl p-5" style={{ backgroundColor: colors.card }}>
            <View className="flex-row justify-between items-center mb-3">
              <View>
                <Text className="text-xs font-space-medium" style={{ color: colors.subtleText }}>
                  #{app.id}
                </Text>
                <Text className="text-base font-space-semibold" style={{ color: colors.text }}>
                  {app.type}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-xs font-space-medium" style={{ color: colors.subtleText }}>
                  Submitted
                </Text>
                <Text className="text-sm font-space-semibold" style={{ color: colors.text }}>
                  {app.submittedAt}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center mb-3">
              <View style={{ width: 4, height: 52, backgroundColor: statusColor(app.status, colors), borderRadius: 999 }} />
              <View className="ml-4 flex-1">
                <Text className="text-sm font-space-medium" style={{ color: colors.text }}>
                  Status: {app.status}
                </Text>
                <Text className="text-xs font-space mt-1" style={{ color: colors.subtleText }}>
                  {app.notes}
                </Text>
              </View>
            </View>

            {index < submittedApplications.length - 1 ? (
              <View className="flex-row items-center mt-2">
                <View style={{ width: 4, height: 24, backgroundColor: colors.border, borderRadius: 999 }} />
                <Text className="ml-4 text-xs font-space" style={{ color: colors.subtleText }}>
                  Awaiting next DCO action
                </Text>
              </View>
            ) : null}
          </View>
        ))}
      </View>
    </AppScreen>
  );
}

