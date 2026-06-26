import { ScrollView, View, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { colors } from '@/theme/colors';

const TRENDING = [
  { tag: '#Garjanaa', posts: '12.4K' },
  { tag: '#JaiHind', posts: '8.2K' },
  { tag: '#CricketBuzz', posts: '45.1K' },
  { tag: '#StartupIndia', posts: '6.7K' },
  { tag: '#ChennaiRains', posts: '3.2K' },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Explore" subtitle="Discover trending topics" />
      <ScrollView contentContainerClassName="pb-28">
        <View className="px-4 py-3">
          <View className="flex-row items-center bg-white dark:bg-dark-surface rounded-full px-4 py-2 border border-gray-200 dark:border-dark-border">
            <MaterialIcons name="search" size={20} color={colors.muted} />
            <TextInput
              placeholder="Search Garjanaa"
              placeholderTextColor={colors.muted}
              className="flex-1 ml-2 font-inter text-base dark:text-white py-1"
            />
          </View>
        </View>

        <View className="px-4">
          <Text className="font-poppins-semibold text-lg dark:text-white mb-3">
            Trending in India
          </Text>
          {TRENDING.map((item) => (
            <View
              key={item.tag}
              className="py-3 border-b border-gray-200 dark:border-dark-border"
            >
              <Text className="font-inter text-muted text-xs">Trending · India</Text>
              <Text className="font-poppins-semibold text-base dark:text-white">{item.tag}</Text>
              <Text className="font-inter text-muted text-sm">{item.posts} Garjans</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
