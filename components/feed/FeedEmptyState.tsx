import { View, Text } from 'react-native';

export default function FeedEmptyState({ message }: { message?: string }) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <Text className="text-4xl mb-4">🇮🇳</Text>
      <Text className="font-poppins text-lg text-center mb-2 dark:text-white">
        No Garjans yet
      </Text>
      <Text className="font-inter text-muted text-center">
        {message ??
          'Be the first to share your voice. Tap the Garjao button to compose.'}
      </Text>
    </View>
  );
}
