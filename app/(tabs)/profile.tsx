import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { fetchProfile } from '@/lib/api';
import { getGarjanLevel } from '@/lib/garjanLevels';
import { formatCount } from '@/lib/utils';
import { useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/theme/colors';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);

  const { data, isLoading } = useQuery({
    queryKey: ['profile', user?.username],
    queryFn: () => fetchProfile(user!.username),
    enabled: !!user?.username,
  });

  const profile = data?.user;
  const level = getGarjanLevel(profile?.garjanScore ?? 0);

  const handleSignOut = async () => {
    await signOut();
    router.replace('/');
  };

  if (!user) return null;

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
        <ScreenHeader title="Profile" />
        <GarjanaLoader />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg" edges={['top']}>
      <ScreenHeader title="Profile" />
      <ScrollView contentContainerClassName="pb-28">
        <LinearGradient
          colors={[colors.saffron, colors.green]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="h-28"
        />

        <View className="px-4 -mt-10">
          <GarjanaAvatar
            name={profile?.name ?? user.name}
            src={profile?.avatarUrl ?? user.image}
            size={80}
          />
          <View className="mt-3 mb-4">
            <View className="flex-row items-center gap-1">
              <Text className="font-poppins text-xl dark:text-white">
                {profile?.name ?? user.name}
              </Text>
              {(profile?.isVerified || profile?.isBlueVerified) && (
                <MaterialIcons name="verified" size={18} color={colors.saffron} />
              )}
            </View>
            <Text className="font-inter text-muted">@{profile?.username ?? user.username}</Text>
            {profile?.bio ? (
              <Text className="font-inter text-sm dark:text-gray-200 mt-2">{profile.bio}</Text>
            ) : null}
            <View className="flex-row items-center gap-1 mt-2 bg-saffron/10 self-start px-3 py-1 rounded-full">
              <Text>{level.emoji}</Text>
              <Text className="font-inter-semibold text-saffron text-sm">{level.label}</Text>
            </View>
          </View>

          <View className="flex-row gap-6 mb-6">
            <View>
              <Text className="font-poppins-semibold dark:text-white">
                {profile?._count?.posts ?? 0}
              </Text>
              <Text className="font-inter text-muted text-sm">Garjans</Text>
            </View>
            <View>
              <Text className="font-poppins-semibold dark:text-white">
                {formatCount(profile?._count?.followers ?? 0)}
              </Text>
              <Text className="font-inter text-muted text-sm">Followers</Text>
            </View>
            <View>
              <Text className="font-poppins-semibold dark:text-white">
                {formatCount(profile?._count?.following ?? 0)}
              </Text>
              <Text className="font-inter text-muted text-sm">Following</Text>
            </View>
          </View>

          <Pressable onPress={handleSignOut} className="py-4 mt-2">
            <Text className="font-inter text-red-500 text-center">Log out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
