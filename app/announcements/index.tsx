import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { SectionHeading } from '@/components/ui/section-heading';
import { announcements as announcementsData } from '@/data/mock-data';
import { useAppTheme } from '@/providers/shell-context';

const categories = ['All', 'Batch', 'Semester', 'Section', 'Emergency'];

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

export default function AnnouncementsScreen() {
  const { colors } = useAppTheme();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = announcementsData.filter(
    (announcement) => activeCategory === 'All' || announcement.category === activeCategory
  );

  return (
    <AppScreen title="Announcements" subtitle="School-wide updates in one glance">
      <SectionHeading title="Filters" subtitle="Filter by category" />
      <View className="flex-row flex-wrap gap-2 mb-6">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => setActiveCategory(category)}
              className="px-3 py-1.5 rounded-full"
              style={{ backgroundColor: isActive ? colors.accent : colors.chip }}
            >
              <Text className="text-xs font-space-medium" style={{ color: isActive ? '#FFFFFF' : colors.text }}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View className="gap-3">
        {filtered.map((announcement, index) => (
          <Link key={announcement.id} href={`/announcements/${announcement.id}`} asChild>
            <Pressable>
              <View
                className="rounded-2xl p-4"
                style={{
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderWidth: 1,
                  borderLeftWidth: 3,
                  borderLeftColor: getCategoryColor(announcement.category, colors),
                }}
              >
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1 mr-3">
                    <View className="flex-row items-center mb-2">
                      <View
                        className="px-2 py-0.5 rounded mr-2"
                        style={{ backgroundColor: getCategoryColor(announcement.category, colors) + '15' }}
                      >
                        <Text
                          className="text-[10px] font-space-medium uppercase"
                          style={{ color: getCategoryColor(announcement.category, colors) }}
                        >
                          {announcement.category}
                        </Text>
                      </View>
                    </View>
                    <Text className="text-base font-space-semibold mb-2" style={{ color: colors.text }}>
                      {announcement.title}
                    </Text>
                    <Text className="text-xs font-space mb-3" style={{ color: colors.subtleText, lineHeight: 18 }}>
                      {announcement.summary}
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <Ionicons name="time-outline" size={12} color={colors.subtleText} />
                    <Text className="text-xs font-space-medium ml-1.5" style={{ color: colors.subtleText }}>
                      Posted {announcement.postedAgo}
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Text className="text-xs font-space-semibold mr-1" style={{ color: colors.accent }}>
                      Read More
                    </Text>
                    <Ionicons name="chevron-forward" size={14} color={colors.accent} />
                  </View>
                </View>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>
    </AppScreen>
  );
}

