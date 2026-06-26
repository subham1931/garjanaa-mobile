import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import ScreenHeader from '@/components/layout/ScreenHeader';

const MOCK_CONVERSATIONS = [
  {
    id: '1',
    user: { name: 'Priya Sharma', username: 'priya_sh' },
    lastMessage: 'Did you see the match last night? 🔥',
    time: '2m',
    unread: 2,
  },
  {
    id: '2',
    user: { name: 'Arjun Patel', username: 'arjun_cricket' },
    lastMessage: 'Let\'s collab on the Andolan post',
    time: '1h',
    unread: 0,
  },
  {
    id: '3',
    user: { name: 'Meera Iyer', username: 'meera_chennai' },
    lastMessage: 'Thanks for the repost!',
    time: 'Yesterday',
    unread: 0,
  },
];

export default function MessagesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Messages" subtitle="Your conversations" />
      <ScrollView contentContainerClassName="pb-28">
        {MOCK_CONVERSATIONS.map((c) => (
          <Pressable
            key={c.id}
            className="flex-row items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-dark-border active:bg-saffron/5"
          >
            <GarjanaAvatar name={c.user.name} size={48} online />
            <View className="flex-1 min-w-0">
              <View className="flex-row justify-between items-center mb-0.5">
                <Text className="font-poppins-semibold text-sm dark:text-white" numberOfLines={1}>
                  {c.user.name}
                </Text>
                <Text className="font-inter text-muted text-xs">{c.time}</Text>
              </View>
              <Text className="font-inter text-muted text-sm" numberOfLines={1}>
                {c.lastMessage}
              </Text>
            </View>
            {c.unread > 0 && (
              <View className="w-5 h-5 rounded-full bg-saffron items-center justify-center">
                <Text className="text-white text-xs font-inter-semibold">{c.unread}</Text>
              </View>
            )}
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
