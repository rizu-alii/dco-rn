import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { announcements } from '@/data/mock-data';
import { useAppTheme } from '@/providers/shell-context';

const getCategoryColor = (category: string, colors: any) => {
  switch (category) {
    case 'Emergency':
      return colors.danger;
    case 'Semester':
      return colors.accent;
    case 'Batch':
      return colors.accentSecondary;
    default:
      return colors.accent;
  }
};

export default function AnnouncementDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();

  const announcement = announcements.find((item) => item.id === id);

  if (!announcement) {
    return (
      <AppScreen title="Announcements" subtitle="Update not found">
        <View className="rounded-2xl p-6 items-center" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
          <Ionicons name="megaphone-outline" size={40} color={colors.accent} />
          <Text className="mt-4 text-base font-space-semibold" style={{ color: colors.text }}>
            Announcement not found
          </Text>
          <Text className="text-xs font-space mt-2 text-center" style={{ color: colors.subtleText, lineHeight: 18 }}>
            It might have been archived. Return to the announcements list.
          </Text>
        </View>
      </AppScreen>
    );
  }

  return (
    <AppScreen title={announcement.title} subtitle={announcement.category} actionHref="/announcements" actionLabel="All Updates">
      <View
        className="rounded-2xl p-5 mb-6"
        style={{
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderWidth: 1,
          borderLeftWidth: 3,
          borderLeftColor: getCategoryColor(announcement.category, colors),
        }}
      >
        <View className="flex-row items-center justify-between mb-3">
          <View
            className="px-2.5 py-1 rounded"
            style={{ backgroundColor: getCategoryColor(announcement.category, colors) + '15' }}
          >
            <Text className="text-[10px] font-space-medium uppercase" style={{ color: getCategoryColor(announcement.category, colors) }}>
              {announcement.category}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="time-outline" size={12} color={colors.subtleText} />
            <Text className="text-xs font-space-medium ml-1.5" style={{ color: colors.subtleText }}>
              Posted {announcement.postedAgo}
            </Text>
          </View>
        </View>
        <Text className="text-xl font-space-bold" style={{ color: colors.text, lineHeight: 28 }}>
          {announcement.title}
        </Text>
      </View>

      <View className="rounded-2xl p-5" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
        <Text className="text-sm font-space" style={{ color: colors.subtleText, lineHeight: 22 }}>
          {announcement.content}
        </Text>
        <View className="mt-6 rounded-xl p-4 flex-row items-center justify-between" style={{ backgroundColor: colors.input }}>
          <View className="flex-1 pr-4">
            <Text className="text-sm font-space-semibold" style={{ color: colors.text }}>
              Need assistance?
            </Text>
            <Text className="text-xs font-space mt-1" style={{ color: colors.subtleText }}>
              Ping the DC office chat bot for summaries or replies.
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/ai-assistant')}
            className="w-10 h-10 rounded-xl items-center justify-center"
            style={{ backgroundColor: colors.card }}
          >
            <Ionicons name="sparkles-outline" size={20} color={colors.accent} />
          </Pressable>
        </View>
      </View>
    </AppScreen>
  );
}

