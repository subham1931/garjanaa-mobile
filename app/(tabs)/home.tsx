import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FeedTabs from '@/components/feed/FeedTabs';
import PostCard from '@/components/feed/PostCard';
import FeedEmptyState from '@/components/feed/FeedEmptyState';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { MOCK_POSTS } from '@/lib/utils';
import type { FeedTab } from '@/types';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<FeedTab>('for-you');
  const posts = MOCK_POSTS;

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Home" subtitle="Bharat ki awaaz" />
      <FeedTabs active={activeTab} onChange={setActiveTab} />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        ListEmptyComponent={FeedEmptyState}
        contentContainerClassName={posts.length === 0 ? 'flex-grow' : 'pb-28'}
        ItemSeparatorComponent={() => <View />}
      />
    </SafeAreaView>
  );
}
