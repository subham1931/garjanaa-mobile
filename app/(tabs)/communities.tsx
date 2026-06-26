import { ScrollView, View, Text, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { fetchCommunities, toggleCommunityJoin } from '@/lib/api';
import { formatCount } from '@/lib/utils';

export default function CommunitiesScreen() {
  const queryClient = useQueryClient();

  const { data: communities = [], isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['communities'],
    queryFn: fetchCommunities,
  });

  const handleJoin = async (slug: string) => {
    await toggleCommunityJoin(slug);
    queryClient.invalidateQueries({ queryKey: ['communities'] });
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Communities" subtitle="Find your tribe" />
      {isLoading ? (
        <GarjanaLoader />
      ) : (
        <ScrollView
          contentContainerClassName="p-4 gap-3 pb-28"
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#FF9933" />
          }
        >
          {communities.length === 0 ? (
            <Text className="font-inter text-muted text-center py-16">
              No communities yet. Create one on the web app.
            </Text>
          ) : (
            communities.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => handleJoin(c.slug)}
                className="bg-white dark:bg-dark-surface rounded-2xl p-4 border border-gray-200 dark:border-dark-border active:opacity-90"
              >
                <View className="flex-row items-start gap-3">
                  <View
                    className="w-12 h-12 rounded-xl items-center justify-center"
                    style={{ backgroundColor: `${c.color ?? '#FF9933'}20` }}
                  >
                    <Text className="text-2xl">{c.icon ?? '🏛️'}</Text>
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between">
                      <Text className="font-poppins-semibold text-base dark:text-white">
                        {c.name}
                      </Text>
                      <Text
                        className={`font-inter-semibold text-xs ${
                          c.isJoined ? 'text-green-600' : 'text-saffron'
                        }`}
                      >
                        {c.isJoined ? 'Joined' : 'Join'}
                      </Text>
                    </View>
                    <Text className="font-inter text-muted text-xs mb-1">
                      {formatCount(c.memberCount)} members
                    </Text>
                    <Text className="font-inter text-sm text-gray-600 dark:text-gray-300">
                      {c.description}
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
