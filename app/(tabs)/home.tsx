import { useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import FeedTabs from '@/components/feed/FeedTabs';
import PostCard from '@/components/feed/PostCard';
import FeedEmptyState from '@/components/feed/FeedEmptyState';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { fetchFeed } from '@/lib/api';
import type { FeedTab } from '@/types';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<FeedTab>('for-you');
  const queryClient = useQueryClient();

  const { data: posts = [], isLoading, isRefetching, refetch, error } = useQuery({
    queryKey: ['feed', activeTab],
    queryFn: () => fetchFeed(activeTab),
  });

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Home" subtitle="Bharat ki awaaz" />
      <FeedTabs active={activeTab} onChange={setActiveTab} />
      {isLoading ? (
        <GarjanaLoader />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onUpdated={() => queryClient.invalidateQueries({ queryKey: ['feed'] })}
            />
          )}
          ListEmptyComponent={
            error ? (
              <FeedEmptyState message="Could not load feed. Check your connection and API URL." />
            ) : (
              <FeedEmptyState />
            )
          }
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#FF9933" />
          }
          contentContainerClassName={posts.length === 0 ? 'flex-grow' : 'pb-28'}
          ItemSeparatorComponent={() => <View />}
        />
      )}
    </SafeAreaView>
  );
}
