import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import GarjanaButton from '@/components/ui/GarjanaButton';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { getGarjanLevel } from '@/lib/garjanLevels';
import { useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/theme/colors';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const level = getGarjanLevel(420);

  const handleSignOut = () => {
    signOut();
    router.replace('/');
  };

  if (!user) return null;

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
          <GarjanaAvatar name={user.name} size={80} />
          <View className="mt-3 mb-4">
            <View className="flex-row items-center gap-1">
              <Text className="font-poppins text-xl dark:text-white">{user.name}</Text>
              <MaterialIcons name="verified" size={18} color={colors.saffron} />
            </View>
            <Text className="font-inter text-muted">@{user.username}</Text>
            <View className="flex-row items-center gap-1 mt-2 bg-saffron/10 self-start px-3 py-1 rounded-full">
              <Text>{level.emoji}</Text>
              <Text className="font-inter-semibold text-saffron text-sm">{level.label}</Text>
            </View>
          </View>

          <View className="flex-row gap-6 mb-6">
            <View>
              <Text className="font-poppins-semibold dark:text-white">42</Text>
              <Text className="font-inter text-muted text-sm">Garjans</Text>
            </View>
            <View>
              <Text className="font-poppins-semibold dark:text-white">1.2K</Text>
              <Text className="font-inter text-muted text-sm">Followers</Text>
            </View>
            <View>
              <Text className="font-poppins-semibold dark:text-white">348</Text>
              <Text className="font-inter text-muted text-sm">Following</Text>
            </View>
          </View>

          <GarjanaButton variant="outlined" fullWidth onPress={() => {}}>
            Edit profile
          </GarjanaButton>

          <Pressable onPress={handleSignOut} className="py-4 mt-4">
            <Text className="font-inter text-red-500 text-center">Log out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
