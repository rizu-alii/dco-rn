import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { AppScreen } from '@/components/layout/app-screen';
import { SectionHeading } from '@/components/ui/section-heading';
import { useAppTheme } from '@/providers/shell-context';

const applicationTypes = [
  'Course drop application',
  'Course clash application',
  'Exam justification',
  'Fee waiver request',
  'Attendance regularization',
  'Subject enrollment',
  'Other',
];

type SelectedFile = {
  id: string;
  name: string;
  type: 'image' | 'pdf';
};

export default function SubmitOverviewScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<string>(applicationTypes[0]);
  const [isTypePickerVisible, setIsTypePickerVisible] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [applicationText, setApplicationText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCameraUpload = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Camera permission needed', 'Please enable camera access in your settings to capture documents.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (!result.canceled && result.assets?.length) {
      const newFile: SelectedFile = {
        id: Date.now().toString(),
        name: result.assets[0].fileName ?? `photo_${Date.now()}.jpg`,
        type: 'image',
      };
      setSelectedFiles((prev) => [...prev, newFile]);
    }
  };

  const handlePdfUpload = async () => {
    const document = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: true,
      multiple: true,
    });

    if (!document.canceled && document.assets && document.assets.length > 0) {
      const newFiles: SelectedFile[] = document.assets.map((asset, index) => ({
        id: `${Date.now()}_${index}`,
        name: asset.name,
        type: 'pdf',
      }));
      setSelectedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleImagePicker = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets?.length) {
      const newFiles: SelectedFile[] = result.assets.map((asset, index) => ({
        id: `${Date.now()}_${index}`,
        name: asset.fileName ?? `image_${Date.now()}_${index}.jpg`,
        type: 'image',
      }));
      setSelectedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (fileId: string) => {
    setSelectedFiles((prev) => prev.filter((file) => file.id !== fileId));
  };

  const handleSubmit = () => {
    if (selectedFiles.length === 0 && !applicationText.trim()) {
      Alert.alert('Required', 'Please add files or type your application before submitting.');
      return;
    }

    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert('Success', 'Application submitted successfully!', [
        { text: 'OK', onPress: () => router.push('/submit/status') },
      ]);
    }, 1500);
  };

  return (
    <AppScreen
      title="Submit Application"
      subtitle="Choose application type and submission method"
      actionHref="/submit/status"
      actionLabel="View Submitted"
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionHeading title="Application Type" />
        <Pressable
          onPress={() => setIsTypePickerVisible(true)}
          className="rounded-2xl p-4 mb-6"
          style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-xs font-space-medium mb-1" style={{ color: colors.subtleText }}>
                Application Type
              </Text>
              <Text className="text-base font-space-semibold" style={{ color: colors.text }}>
                {selectedType}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={20} color={colors.subtleText} />
          </View>
        </Pressable>

        <SectionHeading title="Application Details" subtitle="Type your application (optional)" />
        <View className="rounded-2xl p-4 mb-6" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
          <TextInput
            multiline
            numberOfLines={6}
            placeholder="Write your application here..."
            placeholderTextColor={colors.subtleText}
            value={applicationText}
            onChangeText={setApplicationText}
            className="font-space"
            style={{
              color: colors.text,
              textAlignVertical: 'top',
              minHeight: 120,
              fontSize: 14,
            }}
          />
          <Text className="text-xs font-space mt-2 text-right" style={{ color: colors.subtleText }}>
            {applicationText.length}/1000 characters
          </Text>
        </View>

        <SectionHeading title="Attach Files" subtitle="Add photos or PDFs to support your application" />
        <View className="flex-row gap-3 mb-6">
          <Pressable
            onPress={handleCameraUpload}
            className="flex-1 rounded-2xl p-4"
            style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
          >
            <View className="items-center">
              <View className="w-12 h-12 rounded-xl items-center justify-center mb-2" style={{ backgroundColor: colors.input }}>
                <Ionicons name="camera-outline" size={24} color={colors.accent} />
              </View>
              <Text className="text-xs font-space-semibold text-center" style={{ color: colors.text }}>
                Take Photo
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handleImagePicker}
            className="flex-1 rounded-2xl p-4"
            style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
          >
            <View className="items-center">
              <View className="w-12 h-12 rounded-xl items-center justify-center mb-2" style={{ backgroundColor: colors.input }}>
                <Ionicons name="images-outline" size={24} color={colors.accent} />
              </View>
              <Text className="text-xs font-space-semibold text-center" style={{ color: colors.text }}>
                Choose Images
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handlePdfUpload}
            className="flex-1 rounded-2xl p-4"
            style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
          >
            <View className="items-center">
              <View className="w-12 h-12 rounded-xl items-center justify-center mb-2" style={{ backgroundColor: colors.input }}>
                <Ionicons name="document-text-outline" size={24} color={colors.accent} />
              </View>
              <Text className="text-xs font-space-semibold text-center" style={{ color: colors.text }}>
                Upload PDF
              </Text>
            </View>
          </Pressable>
        </View>

        {selectedFiles.length > 0 ? (
          <View className="mb-6">
            <Text className="text-sm font-space-semibold mb-3" style={{ color: colors.text }}>
              Selected Files ({selectedFiles.length})
            </Text>
            <View className="gap-2">
              {selectedFiles.map((file) => (
                <View
                  key={file.id}
                  className="rounded-2xl p-3"
                  style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}
                >
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 rounded-xl items-center justify-center mr-3" style={{ backgroundColor: colors.input }}>
                      <Ionicons
                        name={file.type === 'pdf' ? 'document-text' : 'image'}
                        size={18}
                        color={colors.accent}
                      />
                    </View>
                    <View className="flex-1 mr-3">
                      <Text className="text-xs font-space-medium mb-0.5" style={{ color: colors.subtleText }}>
                        {file.type === 'pdf' ? 'PDF Document' : 'Image File'}
                      </Text>
                      <Text className="text-sm font-space-semibold" style={{ color: colors.text }} numberOfLines={1}>
                        {file.name}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => removeFile(file.id)}
                      className="w-8 h-8 rounded-lg items-center justify-center"
                      style={{ backgroundColor: colors.input }}
                    >
                      <Ionicons name="close" size={16} color={colors.subtleText} />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        <Pressable
          onPress={handleSubmit}
          disabled={isSubmitting || (selectedFiles.length === 0 && !applicationText.trim())}
          className="rounded-xl p-4 mb-4"
          style={{
            backgroundColor: colors.accent,
            opacity: isSubmitting || (selectedFiles.length === 0 && !applicationText.trim()) ? 0.6 : 1,
          }}
        >
          <Text className="text-center text-white text-base font-space-semibold">
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Text>
        </Pressable>

        <Link href="/submit/status" asChild>
          <Pressable
            className="rounded-2xl p-4 mb-6"
            style={{ backgroundColor: colors.input }}
          >
            <View className="flex-row items-center justify-center">
              <Ionicons name="list-outline" size={20} color={colors.accent} />
              <Text className="text-sm font-space-semibold ml-2" style={{ color: colors.accent }}>
                View Submitted Applications
              </Text>
            </View>
          </Pressable>
        </Link>
      </ScrollView>

      <Modal animationType="fade" transparent visible={isTypePickerVisible} onRequestClose={() => setIsTypePickerVisible(false)}>
        <Pressable onPress={() => setIsTypePickerVisible(false)} style={{ flex: 1, backgroundColor: '#00000080' }}>
          <View className="absolute bottom-0 left-0 right-0 rounded-t-3xl p-5" style={{ backgroundColor: colors.card }}>
            <Text className="text-center text-base font-space-semibold mb-4" style={{ color: colors.text }}>
              Select Application Type
            </Text>
            {applicationTypes.map((type) => {
              const isSelected = type === selectedType;
              return (
                <Pressable
                  key={type}
                  onPress={() => {
                    setSelectedType(type);
                    setIsTypePickerVisible(false);
                  }}
                  className="rounded-xl px-4 py-3 mb-2"
                  style={{ backgroundColor: isSelected ? colors.accent : colors.input }}
                >
                  <Text className="text-base font-space-semibold" style={{ color: isSelected ? '#fff' : colors.text }}>
                    {type}
                  </Text>
                </Pressable>
              );
            })}
      </View>
        </Pressable>
      </Modal>
    </AppScreen>
  );
}

