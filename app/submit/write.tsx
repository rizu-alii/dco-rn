import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { SectionHeading } from '@/components/ui/section-heading';
import { useAppTheme } from '@/providers/shell-context';

export default function WriteApplicationScreen() {
  const { colors } = useAppTheme();
  const [title, setTitle] = useState('');
  const [recipient, setRecipient] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!title || !recipient || !details) {
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <AppScreen title="Type Application" subtitle="Write a formal request with details" actionHref="/submit/status" actionLabel="Submitted">
      <View className="rounded-3xl p-4 mb-6" style={{ backgroundColor: colors.card }}>
        <Text className="text-base font-space-semibold mb-1" style={{ color: colors.text }}>
          DCO Guidelines
        </Text>
        <Text className="text-sm font-space" style={{ color: colors.subtleText }}>
          Add subject, recipient, context, and attach evidence for faster approvals. The AI assistant can help you polish
          tone or summarize issues.
        </Text>
      </View>

      <SectionHeading title="Application Details" />
      <View className="gap-4 mb-8">
        <View>
          <Text className="text-sm font-space-medium mb-1" style={{ color: colors.text }}>
            Application Title
          </Text>
          <TextInput
            placeholder="e.g. Attendance Regularization for CS-205"
            placeholderTextColor={colors.subtleText}
            value={title}
            onChangeText={setTitle}
            className="rounded-2xl px-4 py-3 font-space"
            style={{ backgroundColor: colors.input, color: colors.text }}
          />
        </View>

        <View>
          <Text className="text-sm font-space-medium mb-1" style={{ color: colors.text }}>
            Recipient / Approver
          </Text>
          <TextInput
            placeholder="Dean Academics, DCO Office"
            placeholderTextColor={colors.subtleText}
            value={recipient}
            onChangeText={setRecipient}
            className="rounded-2xl px-4 py-3 font-space"
            style={{ backgroundColor: colors.input, color: colors.text }}
          />
        </View>

        <View>
          <Text className="text-sm font-space-medium mb-1" style={{ color: colors.text }}>
            Full Application Text
          </Text>
          <TextInput
            multiline
            numberOfLines={8}
            placeholder="Dear Sir/Madam,..."
            placeholderTextColor={colors.subtleText}
            value={details}
            onChangeText={setDetails}
            className="rounded-2xl px-4 py-4 font-space"
            style={{ backgroundColor: colors.input, color: colors.text, textAlignVertical: 'top', minHeight: 220 }}
          />
          <Text className="text-xs font-space mt-2 text-right" style={{ color: colors.subtleText }}>
            {details.length}/1000 characters
          </Text>
        </View>
      </View>

      {submitted ? (
        <LinearGradient colors={['#2DD686', '#24C8FF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="rounded-3xl p-5 mb-6">
          <Text className="text-white text-base font-space-semibold">Typed Application Saved</Text>
          <Text className="text-white/90 font-space mt-2 text-sm" style={{ lineHeight: 20 }}>
            We attached your formatted letter with a digital signature placeholder. Track it from the status screen.
          </Text>
        </LinearGradient>
      ) : null}

      <Pressable
        onPress={handleSubmit}
        disabled={!title || !recipient || !details}
        className="rounded-full py-4"
        style={{ backgroundColor: colors.accent, opacity: !title || !recipient || !details ? 0.6 : 1 }}
      >
        <Text className="text-center text-white text-base font-space-semibold">Submit Typed Application</Text>
      </Pressable>
    </AppScreen>
  );
}

