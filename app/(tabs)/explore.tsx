import { useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { fetchSheharRadar, searchGarjanaa } from '@/lib/api';
import { formatCount } from '@/lib/utils';
import { colors } from '@/theme/colors';
import type { SheharTrending } from '@/types';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: radar, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['shehar-radar'],
    queryFn: () => fetchSheharRadar(),
  });

  const { data: searchResults, isLoading: searchLoading } = useQuery({
    queryKey: ['search', searchTerm],
    queryFn: () => searchGarjanaa(searchTerm),
    enabled: searchTerm.length >= 2,
  });

  const trending = radar?.trending ?? [];

  const handleSearch = () => {
    setSearchTerm(query.trim());
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Explore" subtitle="Discover trending topics" />
      <ScrollView
        contentContainerClassName="pb-28"
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#FF9933" />
        }
      >
        <View className="px-4 py-3">
          <View className="flex-row items-center bg-white dark:bg-dark-surface rounded-full px-4 py-2 border border-gray-200 dark:border-dark-border">
            <MaterialIcons name="search" size={20} color={colors.muted} />
            <TextInput
              placeholder="Search Garjanaa"
              placeholderTextColor={colors.muted}
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
              className="flex-1 ml-2 font-inter text-base dark:text-white py-1"
            />
            {query.length > 0 && (
              <Pressable onPress={handleSearch}>
                <MaterialIcons name="arrow-forward" size={20} color={colors.saffron} />
              </Pressable>
            )}
          </View>
        </View>

        {searchTerm.length >= 2 && (
          <View className="px-4 mb-4">
            <Text className="font-poppins-semibold text-lg dark:text-white mb-3">
              Search results
            </Text>
            {searchLoading ? (
              <GarjanaLoader />
            ) : (
              <>
                {(searchResults?.users ?? []).slice(0, 5).map((u) => (
                  <View key={u.id} className="py-2 border-b border-gray-200 dark:border-dark-border">
                    <Text className="font-poppins-semibold dark:text-white">{u.name}</Text>
                    <Text className="font-inter text-muted text-sm">@{u.username}</Text>
                  </View>
                ))}
                {(searchResults?.hashtags ?? []).slice(0, 5).map((h) => (
                  <View key={h.name} className="py-2 border-b border-gray-200 dark:border-dark-border">
                    <Text className="font-poppins-semibold dark:text-white">#{h.name}</Text>
                    <Text className="font-inter text-muted text-sm">
                      {formatCount(h.count)} Garjans
                    </Text>
                  </View>
                ))}
                {!searchResults?.users?.length && !searchResults?.hashtags?.length && (
                  <Text className="font-inter text-muted">No results found.</Text>
                )}
              </>
            )}
          </View>
        )}

        <View className="px-4">
          <Text className="font-poppins-semibold text-lg dark:text-white mb-3">
            Trending in India
          </Text>
          {isLoading ? (
            <GarjanaLoader />
          ) : trending.length === 0 ? (
            <Text className="font-inter text-muted">No trending topics right now.</Text>
          ) : (
            trending.map((item: SheharTrending) => (
              <View
                key={`${item.city}-${item.hashtag}`}
                className="py-3 border-b border-gray-200 dark:border-dark-border"
              >
                <Text className="font-inter text-muted text-xs">
                  Trending · {item.city}
                </Text>
                <Text className="font-poppins-semibold text-base dark:text-white">
                  #{item.hashtag}
                </Text>
                <Text className="font-inter text-muted text-sm">
                  {formatCount(item.posts)} Garjans · {item.category}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
