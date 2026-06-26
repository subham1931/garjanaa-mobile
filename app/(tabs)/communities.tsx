import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '@/components/layout/ScreenHeader';

const MOCK_COMMUNITIES = [
  {
    id: '1',
    name: 'Cricket Buzz',
    icon: '🏏',
    members: '124K',
    description: 'Live match discussions, memes, and hot takes.',
    color: '#138808',
  },
  {
    id: '2',
    name: 'Startup India',
    icon: '🚀',
    members: '89K',
    description: 'Founders, builders, and Bharat-first startups.',
    color: '#FF9933',
  },
  {
    id: '3',
    name: 'Bollywood Beat',
    icon: '🎬',
    members: '210K',
    description: 'Films, music, and celebrity buzz.',
    color: '#1A56C4',
  },
  {
    id: '4',
    name: 'Shehar Samachar',
    icon: '📰',
    members: '56K',
    description: 'City news and local voices from across India.',
    color: '#000080',
  },
];

export default function CommunitiesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Communities" subtitle="Find your tribe" />
      <ScrollView contentContainerClassName="p-4 gap-3 pb-28">
        {MOCK_COMMUNITIES.map((c) => (
          <Pressable
            key={c.id}
            className="bg-white dark:bg-dark-surface rounded-2xl p-4 border border-gray-200 dark:border-dark-border active:opacity-90"
          >
            <View className="flex-row items-start gap-3">
              <View
                className="w-12 h-12 rounded-xl items-center justify-center"
                style={{ backgroundColor: `${c.color}20` }}
              >
                <Text className="text-2xl">{c.icon}</Text>
              </View>
              <View className="flex-1">
                <Text className="font-poppins-semibold text-base dark:text-white">{c.name}</Text>
                <Text className="font-inter text-muted text-xs mb-1">{c.members} members</Text>
                <Text className="font-inter text-sm text-gray-600 dark:text-gray-300">
                  {c.description}
                </Text>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
