import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { aiAssistMessages } from '@/data/mock-data';
import { useAppTheme } from '@/providers/shell-context';

export default function AiAssistantScreen() {
  const { colors } = useAppTheme();
  const [messages, setMessages] = useState(aiAssistMessages);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) {
      return;
    }

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user' as const,
      message: input.trim(),
      timestamp: 'Just now',
    };

    const botReply = {
      id: `${Date.now()}-bot`,
      sender: 'bot' as const,
      message: 'On it! I will summarize this for the DCO team and draft a response for you.',
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMessage, botReply]);
    setInput('');
  };

  return (
    <AppScreen title="AI Assistant" subtitle="Get help with your applications" scrollable={false}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View className="flex-1 mb-4">
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            {messages.map((message) => {
              const isUser = message.sender === 'user';
              return (
                <View key={message.id} className={`mb-3 ${isUser ? 'items-end' : 'items-start'}`}>
                  <View
                    className="rounded-2xl px-4 py-3 max-w-[85%]"
                    style={{
                      backgroundColor: isUser ? colors.accent : colors.card,
                      borderColor: isUser ? 'transparent' : colors.border,
                      borderWidth: isUser ? 0 : 1,
                    }}
                  >
                    <Text
                      className="text-sm font-space"
                      style={{ color: isUser ? '#FFFFFF' : colors.text, lineHeight: 20 }}
                    >
                      {message.message}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>

        <View 
          className="flex-row items-center rounded-xl px-4 py-3" 
          style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
        >
          <Pressable className="mr-3 rounded-xl p-2" style={{ backgroundColor: colors.input }}>
            <Ionicons name="mic-outline" size={18} color={colors.accent} />
          </Pressable>
          <TextInput
            placeholder="Type your message..."
            placeholderTextColor={colors.subtleText}
            value={input}
            onChangeText={setInput}
            className="flex-1 font-space"
            style={{ color: colors.text, fontSize: 14 }}
            multiline
          />
          <Pressable
            onPress={handleSend}
            disabled={!input.trim()}
            className="ml-3 rounded-xl p-2.5"
            style={{ backgroundColor: colors.accent, opacity: !input.trim() ? 0.6 : 1 }}
          >
            <Ionicons name="send" size={16} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </AppScreen>
  );
}

