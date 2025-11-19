import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SectionHeading } from '@/components/ui/section-heading';
import { useAppTheme } from '@/providers/shell-context';

const highlights = [
  { title: 'Centralized Requests', description: 'Submit every DCO form digitally with smart templates.' },
  { title: 'Instant Alerts', description: 'Get notified about approvals, exams, and announcements in real time.' },
  { title: 'AI Copilot', description: 'Draft applications or summaries with guided assistance.' },
];

export default function LoginScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const [email, setEmail] = useState('alex.student@university.edu');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/');
    }, 700);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 48 }} showsVerticalScrollIndicator={false}>
          <View className="items-start mb-8">
            <View className="w-16 h-16 rounded-2xl items-center justify-center mb-4" style={{ backgroundColor: colors.accent + '15' }}>
              <Text className="text-2xl font-space-bold" style={{ color: colors.accent }}>DCO</Text>
            </View>
            <Text className="text-sm font-space-medium uppercase tracking-wide mb-1" style={{ color: colors.subtleText }}>Digital Control Office</Text>
            <Text className="text-3xl font-space-bold mt-2" style={{ color: colors.text, lineHeight: 40 }}>Welcome back</Text>
            <Text className="mt-3 font-space text-sm" style={{ color: colors.subtleText, lineHeight: 20 }}>
              Sign in to manage applications, track approvals, and stay synced with the DCO office.
            </Text>
          </View>

          <View className="rounded-2xl p-6 mb-6" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
            <Text className="text-lg font-space-semibold mb-4" style={{ color: colors.text }}>
              Log in to continue
            </Text>
            <View className="mb-4">
              <Text className="text-xs font-space-medium mb-2 uppercase" style={{ color: colors.subtleText }}>
                University Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@university.edu"
                autoCapitalize="none"
                keyboardType="email-address"
                placeholderTextColor={colors.subtleText}
                className="rounded-2xl px-4 py-3 font-space"
                style={{ backgroundColor: colors.input, color: colors.text }}
              />
            </View>
            <View className="mb-6">
              <Text className="text-xs font-space-medium mb-2 uppercase" style={{ color: colors.subtleText }}>
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your passcode"
                secureTextEntry
                placeholderTextColor={colors.subtleText}
                className="rounded-2xl px-4 py-3 font-space"
                style={{ backgroundColor: colors.input, color: colors.text }}
              />
            </View>
            <Pressable
              onPress={handleLogin}
              disabled={!email || !password || loading}
              className="rounded-xl py-4"
              style={{ backgroundColor: colors.accent, opacity: !email || !password || loading ? 0.6 : 1 }}
            >
              <Text className="text-center text-white text-base font-space-semibold">
                {loading ? 'Signing in...' : 'Enter workspace'}
              </Text>
            </Pressable>
            <Pressable onPress={() => router.replace('/')} className="mt-4">
              <Text className="text-center text-sm font-space-semibold" style={{ color: colors.accent }}>
                Continue as guest
              </Text>
            </Pressable>
          </View>

          <SectionHeading title="Why DCO Office App?" subtitle="Unified data + communication" />
          <View className="gap-3">
            {highlights.map((item, index) => (
              <View
                key={item.title}
                className="rounded-2xl p-4"
                style={{
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderWidth: 1,
                  borderLeftWidth: 3,
                  borderLeftColor: colors.accent,
                }}
              >
                <Text className="text-base font-space-semibold mb-1" style={{ color: colors.text }}>
                  {item.title}
                </Text>
                <Text className="text-xs font-space" style={{ color: colors.subtleText, lineHeight: 18 }}>
                  {item.description}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

