import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import "./global.css";

import { AppScreen } from '@/components/layout/app-screen';
import { SectionHeading } from '@/components/ui/section-heading';
import { notifications } from '@/data/mock-data';
import { useAppTheme } from '@/providers/shell-context';

type QuickAction = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  href: '/submit' | '/announcements' | '/exam-status' | '/ai-assistant';
};

const quickActions: QuickAction[] = [
  { icon: 'document-text-outline', title: 'Submit Application', subtitle: 'Send latest forms', href: '/submit' },
  { icon: 'megaphone-outline', title: 'Announcements', subtitle: 'Stay updated', href: '/announcements' },
  { icon: 'bar-chart-outline', title: 'Exam Status', subtitle: 'Check progress', href: '/exam-status' },
  { icon: 'sparkles-outline', title: 'AI Assistant', subtitle: 'Draft + plan', href: '/ai-assistant' },
];

export default function DashboardScreen() {
  const { colors } = useAppTheme();

  return (
    <AppScreen title="Welcome, Alex!" subtitle="Let’s make today productive">
      <View
        className="rounded-2xl p-5 mb-6"
        style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
      >
        <Text className="text-sm font-space-medium mb-2" style={{ color: colors.subtleText }}>Quick Sync</Text>
        <Text className="text-xl font-space-bold mb-2" style={{ color: colors.text, lineHeight: 28 }}>Digital Control Office</Text>
        <Text className="font-space text-xs mb-5" style={{ color: colors.subtleText, lineHeight: 18 }}>
          Automate applications, notifications, and exam updates in one place.
        </Text>
        <View className="flex-row">
          <View className="flex-1">
            <Text className="text-xs font-space mb-1" style={{ color: colors.subtleText }}>Active Applications</Text>
            <Text className="text-xl font-space-bold" style={{ color: colors.text }}>09</Text>
          </View>
          <View className="flex-1">
            <Text className="text-xs font-space mb-1" style={{ color: colors.subtleText }}>Pending Reviews</Text>
            <Text className="text-xl font-space-bold" style={{ color: colors.text }}>04</Text>
          </View>
          <View className="flex-1">
            <Text className="text-xs font-space mb-1" style={{ color: colors.subtleText }}>Exam Alerts</Text>
            <Text className="text-xl font-space-bold" style={{ color: colors.text }}>02</Text>
          </View>
        </View>
      </View>

      <SectionHeading title="Quick Actions" subtitle="Access core DC office workflows" />
      <View className="flex-row flex-wrap -mx-2 mb-8">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href} asChild>
            <Pressable
              className="w-1/2 px-2 mb-4"
              style={{ height: 140 }}
            >
              <View className="flex-1 rounded-3xl p-4" style={{ backgroundColor: colors.card }}>
                <View className="w-11 h-11 rounded-2xl items-center justify-center mb-4" style={{ backgroundColor: colors.input }}>
                  <Ionicons name={action.icon as any} size={22} color={colors.accent} />
                </View>
                <Text className="text-sm font-space-semibold" style={{ color: colors.text }}>
                  {action.title}
                </Text>
                <Text className="text-xs font-space mt-0.5" style={{ color: colors.subtleText }}>
                  {action.subtitle}
                </Text>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>

      <SectionHeading title="Recent Notifications" subtitle="Never miss a DCO alert" />
      <View className="gap-3">
        {notifications.map((notification, index) => (
          <View
            key={notification.id}
            className="rounded-2xl p-4"
            style={{
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderWidth: 1,
              borderLeftWidth: 3,
              borderLeftColor: colors.accent,
            }}
          >
            <View className="flex-row items-start">
              <View className="w-10 h-10 rounded-xl items-center justify-center mr-3" style={{ backgroundColor: colors.input }}>
                <Ionicons
                  name={index === 0 ? 'checkmark-circle' : index === 1 ? 'time-outline' : 'mail-outline'}
                  size={18}
                  color={colors.accent}
                />
              </View>
              <View className="flex-1">
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-sm font-space-semibold" style={{ color: colors.text }}>
                    {notification.title}
                  </Text>
                  <Text className="text-xs font-space-medium" style={{ color: colors.subtleText }}>
                    {notification.timeAgo}
                  </Text>
                </View>
                <Text className="text-xs font-space" style={{ color: colors.subtleText, lineHeight: 18 }}>
                  {notification.body}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </AppScreen>
  );
}

