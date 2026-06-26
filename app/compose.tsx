import { useState } from 'react';
import { View, Text, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native-paper';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaButton from '@/components/ui/GarjanaButton';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import { useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/theme/colors';

export default function ComposeScreen() {
  const user = useAuthStore((s) => s.user);
  const [content, setContent] = useState('');
  const maxLength = 280;

  const handlePost = () => {
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-dark-bg">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-dark-border">
          <Pressable onPress={() => router.back()} className="p-2">
            <MaterialIcons name="close" size={24} color={colors.muted} />
          </Pressable>
          <Text className="font-poppins-semibold text-lg dark:text-white">Garjao!</Text>
          <GarjanaButton
            onPress={handlePost}
            disabled={!content.trim()}
            style={{ minWidth: 72 }}
          >
            Post
          </GarjanaButton>
        </View>

        <View className="flex-row gap-3 p-4 flex-1">
          {user && <GarjanaAvatar name={user.name} size={44} />}
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="What's on your mind, Bharat?"
            placeholderTextColor={colors.muted}
            multiline
            maxLength={maxLength}
            className="flex-1 font-inter text-base dark:text-white"
            style={{ textAlignVertical: 'top', minHeight: 120 }}
          />
        </View>

        <View className="flex-row items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-dark-border">
          <View className="flex-row gap-4">
            <MaterialIcons name="image" size={24} color={colors.saffron} />
            <MaterialIcons name="mic" size={24} color={colors.saffron} />
            <MaterialIcons name="poll" size={24} color={colors.saffron} />
          </View>
          <Text className="font-inter text-muted text-sm">
            {content.length}/{maxLength}
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
