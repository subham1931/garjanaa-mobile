import { ScrollView, View, Text, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { fetchConversations } from '@/lib/api';
import { formatPostDate } from '@/lib/utils';

export default function MessagesScreen() {
  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['messages'],
    queryFn: fetchConversations,
  });

  const conversations = data?.conversations ?? [];

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Messages" subtitle="Your conversations" />
      {isLoading ? (
        <GarjanaLoader />
      ) : (
        <ScrollView
          contentContainerClassName="pb-28"
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#FF9933" />
          }
        >
          {conversations.length === 0 ? (
            <Text className="font-inter text-muted text-center py-16 px-8">
              No messages yet. Start a conversation from someone&apos;s profile on the web app.
            </Text>
          ) : (
            conversations.map((c) => (
              <Pressable
                key={c.id}
                className="flex-row items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-dark-border active:bg-saffron/5"
              >
                <GarjanaAvatar name={c.user.name} src={c.user.avatarUrl} size={48} online />
                <View className="flex-1 min-w-0">
                  <View className="flex-row justify-between items-center mb-0.5">
                    <Text className="font-poppins-semibold text-sm dark:text-white" numberOfLines={1}>
                      {c.user.name}
                    </Text>
                    <Text className="font-inter text-muted text-xs">
                      {formatPostDate(c.lastMessageAt)}
                    </Text>
                  </View>
                  <Text className="font-inter text-muted text-sm" numberOfLines={1}>
                    {c.lastMessage || 'No messages yet'}
                  </Text>
                </View>
                {c.unreadCount > 0 && (
                  <View className="w-5 h-5 rounded-full bg-saffron items-center justify-center">
                    <Text className="text-white text-xs font-inter-semibold">{c.unreadCount}</Text>
                  </View>
                )}
              </Pressable>
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
