import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { SectionHeading } from '@/components/ui/section-heading';
import { useAppTheme } from '@/providers/shell-context';

const eligibleExams = [
  { id: 'math-101', course: 'Math 101', date: 'Dec 15, 2025', time: '9:00 AM', venue: 'Hall A' },
  { id: 'cs-205', course: 'CS 205', date: 'Dec 18, 2025', time: '2:00 PM', venue: 'Lab 3' },
  { id: 'eng-102', course: 'English 102', date: 'Dec 20, 2025', time: '11:00 AM', venue: 'Hall B' },
];

const ineligibleExams = [
  { id: 'phy-115', course: 'Physics 115', reason: 'Attendance below 75%', date: 'Dec 22, 2025' },
  { id: 'chem-110', course: 'Chemistry 110', reason: 'Pending fee payment', date: 'Dec 25, 2025' },
];

export default function ExamStatusScreen() {
  const { colors } = useAppTheme();

  return (
    <AppScreen title="Exam Status" subtitle="View eligible and ineligible exams" actionHref="/ai-assistant" actionLabel="Ask AI">
      <View className="rounded-2xl p-4 mb-6" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
        <Text className="text-sm font-space-medium mb-2" style={{ color: colors.subtleText }}>Exam Control Center</Text>
        <Text className="text-lg font-space-bold mb-2" style={{ color: colors.text }}>
          Track your exam eligibility
        </Text>
        <Text className="text-xs font-space" style={{ color: colors.subtleText, lineHeight: 18 }}>
          View which exams you can sit and which require justification. Submit justification requests for ineligible exams.
        </Text>
      </View>

      <SectionHeading title="Eligible Exams" subtitle="You can sit for these exams" />
      <View className="gap-3 mb-6">
        {eligibleExams.map((exam) => (
          <View key={exam.id} className="rounded-2xl p-4" style={{ backgroundColor: colors.card, borderColor: colors.success + '30', borderWidth: 1 }}>
            <View className="flex-row items-start justify-between mb-3">
              <View className="flex-1">
                <Text className="text-xs font-space-medium mb-1" style={{ color: colors.subtleText }}>
                  {exam.id.toUpperCase()}
                </Text>
                <Text className="text-base font-space-semibold mb-2" style={{ color: colors.text }}>
                  {exam.course}
                </Text>
                <View className="flex-row items-center mb-1">
                  <Ionicons name="calendar-outline" size={14} color={colors.subtleText} />
                  <Text className="text-xs font-space ml-2" style={{ color: colors.subtleText }}>
                    {exam.date} at {exam.time}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="location-outline" size={14} color={colors.subtleText} />
                  <Text className="text-xs font-space ml-2" style={{ color: colors.subtleText }}>
                    {exam.venue}
                  </Text>
                </View>
              </View>
              <View className="px-3 py-1.5 rounded-lg" style={{ backgroundColor: colors.success + '15' }}>
                <Text className="text-xs font-space-semibold" style={{ color: colors.success }}>
                  Eligible
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <SectionHeading title="Ineligible Exams" subtitle="Require justification to sit" />
      <View className="gap-3">
        {ineligibleExams.map((exam) => (
          <View key={exam.id} className="rounded-2xl p-4" style={{ backgroundColor: colors.card, borderColor: colors.warning + '30', borderWidth: 1 }}>
            <View className="flex-row items-start justify-between mb-3">
              <View className="flex-1">
                <Text className="text-xs font-space-medium mb-1" style={{ color: colors.subtleText }}>
                  {exam.id.toUpperCase()}
                </Text>
                <Text className="text-base font-space-semibold mb-2" style={{ color: colors.text }}>
                  {exam.course}
                </Text>
                <View className="flex-row items-center mb-1">
                  <Ionicons name="calendar-outline" size={14} color={colors.subtleText} />
                  <Text className="text-xs font-space ml-2" style={{ color: colors.subtleText }}>
                    Scheduled: {exam.date}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="alert-circle-outline" size={14} color={colors.warning} />
                  <Text className="text-xs font-space ml-2" style={{ color: colors.warning }}>
                    {exam.reason}
                  </Text>
                </View>
              </View>
              <View className="px-3 py-1.5 rounded-lg" style={{ backgroundColor: colors.warning + '15' }}>
                <Text className="text-xs font-space-semibold" style={{ color: colors.warning }}>
                  Not Eligible
                </Text>
              </View>
            </View>
            <Link href="/submit" asChild>
              <Pressable className="rounded-xl px-4 py-2.5 mt-3" style={{ backgroundColor: colors.accent }}>
                <View className="flex-row items-center justify-center">
                  <Ionicons name="document-text-outline" size={16} color="#fff" />
                  <Text className="text-sm font-space-semibold ml-2 text-white">Submit Justification</Text>
                </View>
              </Pressable>
            </Link>
          </View>
        ))}
      </View>
    </AppScreen>
  );
}

