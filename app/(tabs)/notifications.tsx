import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { colors } from '@/theme/colors';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'like' as const,
    sender: { name: 'Priya Sharma', username: 'priya_sh' },
    text: 'liked your Garjan',
    time: '2m',
  },
  {
    id: '2',
    type: 'follow' as const,
    sender: { name: 'Arjun Patel', username: 'arjun_cricket' },
    text: 'started following you',
    time: '1h',
  },
  {
    id: '3',
    type: 'repost' as const,
    sender: { name: 'Kavya Reddy', username: 'kavya_builds' },
    text: 'reposted your Garjan',
    time: '3h',
  },
];

const iconMap = {
  like: 'favorite',
  follow: 'person-add',
  repost: 'repeat',
  reply: 'chat-bubble',
  mention: 'alternate-email',
  message: 'message',
} as const;

export default function NotificationsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Notifications" subtitle="Stay in the loop" />
      <ScrollView contentContainerClassName="pb-28">
        {MOCK_NOTIFICATIONS.map((n) => (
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
            <GarjanaAvatar name={n.sender.name} size={40} />
            <View className="flex-1">
              <Text className="font-inter text-sm dark:text-white">
                <Text className="font-inter-semibold">{n.sender.name}</Text> {n.text}
              </Text>
              <Text className="font-inter text-muted text-xs mt-0.5">{n.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
