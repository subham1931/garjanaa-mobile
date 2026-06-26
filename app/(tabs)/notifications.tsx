import { ScrollView, View, Text, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { fetchNotifications } from '@/lib/api';
import { formatPostDate } from '@/lib/utils';
import { colors } from '@/theme/colors';
import type { NotificationItem } from '@/types';

const iconMap = {
  like: 'favorite',
  follow: 'person-add',
  repost: 'repeat',
  reply: 'chat-bubble',
  mention: 'alternate-email',
  message: 'message',
} as const;

function notificationText(n: NotificationItem) {
  switch (n.type) {
    case 'like':
      return 'liked your Garjan';
    case 'follow':
      return 'started following you';
    case 'repost':
      return 'reposted your Garjan';
    case 'reply':
      return 'replied to your Garjan';
    case 'mention':
      return 'mentioned you';
    case 'message':
      return 'sent you a message';
    default:
      return 'interacted with you';
  }
}

export default function NotificationsScreen() {
  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
  });

  const notifications = data?.notifications ?? [];

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Notifications" subtitle="Stay in the loop" />
      {isLoading ? (
        <GarjanaLoader />
      ) : (
        <ScrollView
          contentContainerClassName="pb-28"
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#FF9933" />
          }
        >
          {notifications.length === 0 ? (
            <Text className="font-inter text-muted text-center py-16 px-8">
              No notifications yet. When someone likes or follows you, it will show up here.
            </Text>
          ) : (
            notifications.map((n) => (
              <View
                key={n.id}
                className="flex-row items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-dark-border"
              >
                <MaterialIcons
                  name={iconMap[n.type]}
                  size={20}
                  color={colors.saffron}
                  style={{ marginTop: 2 }}
                />
                <GarjanaAvatar name={n.sender.name} src={n.sender.avatarUrl} size={40} />
                <View className="flex-1">
                  <Text className="font-inter text-sm dark:text-white">
                    <Text className="font-inter-semibold">{n.sender.name}</Text>{' '}
                    {notificationText(n)}
                  </Text>
                  <Text className="font-inter text-muted text-xs mt-0.5">
                    {formatPostDate(n.createdAt)}
                  </Text>
                </View>
                {!n.read && <View className="w-2 h-2 rounded-full bg-saffron" />}
              </View>
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
