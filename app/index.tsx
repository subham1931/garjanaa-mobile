import { View, Text, Pressable } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import GarjanaButton from '@/components/ui/GarjanaButton';
import { GarjanaLogoMark } from '@/components/ui/GarjanaAvatar';
import { useAuthStore } from '@/store/useAuthStore';
import { APP_NAME, APP_TAGLINE, APP_TAGLINE_HI } from '@/constants/config';

export default function WelcomeScreen() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (isAuthenticated) {
    return <Redirect href="/(tabs)/home" />;
  }

  return (
    <View className="flex-1 bg-dark-bg">
      <LinearGradient
        colors={['rgba(255,153,51,0.15)', 'transparent', 'rgba(19,136,8,0.1)']}
        className="absolute inset-0"
      />

      <SafeAreaView className="flex-1 px-6 justify-between py-8">
        <View className="flex-row items-center gap-3">
          <GarjanaLogoMark size={48} />
          <Text className="font-poppins text-white text-2xl">{APP_NAME}</Text>
        </View>

        <View className="flex-1 justify-center">
          <Text className="font-poppins text-white text-4xl leading-tight mb-3">
            {APP_TAGLINE}
          </Text>
          <Text className="font-inter text-saffron text-lg mb-4">{APP_TAGLINE_HI}</Text>
          <Text className="font-inter text-muted text-base leading-6 max-w-sm">
            Join millions of voices across Bharat. Share Garjans, connect with communities, and
            make your awaaz heard.
          </Text>
        </View>

        <View style={{ gap: 12, width: '100%' }}>
          <GarjanaButton fullWidth onPress={() => router.push('/(auth)/register')}>
            Create account
          </GarjanaButton>
          <GarjanaButton
            fullWidth
            variant="outlined"
            onDark
            onPress={() => router.push('/(auth)/login')}
          >
            Log in
          </GarjanaButton>
          <Pressable className="py-2">
            <Text className="font-inter text-muted text-center text-xs">
              By continuing, you agree to Garjanaa Terms & Privacy Policy
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
