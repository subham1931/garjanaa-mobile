import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { GarjanaLogoMark } from '@/components/ui/GarjanaAvatar';
import { APP_NAME, APP_TAGLINE, APP_TAGLINE_HI } from '@/constants/config';

interface AuthShellProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthShell({ children, title, subtitle }: AuthShellProps) {
  return (
    <View className="flex-1 bg-dark-bg">
      <LinearGradient
        colors={['rgba(255,153,51,0.12)', 'transparent', 'rgba(19,136,8,0.08)']}
        className="absolute inset-0"
      />

      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            contentContainerClassName="flex-grow px-6 pb-10"
            keyboardShouldPersistTaps="handled"
          >
            <View className="flex-row items-center gap-3 pt-4 mb-10">
              <GarjanaLogoMark />
              <Text className="font-poppins text-white text-xl">{APP_NAME}</Text>
            </View>

            <View className="mb-8">
              <Text className="font-poppins text-white text-3xl mb-2">{APP_TAGLINE}</Text>
              <Text className="font-inter text-muted text-base mb-1">{APP_TAGLINE_HI}</Text>
              <Text className="font-inter text-muted/80 text-sm leading-5">
                A professional social platform built for India — where culture, conversation, and
                community come together.
              </Text>
            </View>

            <View className="bg-dark-surface/90 border border-dark-border rounded-2xl p-6">
              <Text className="font-poppins text-white text-xl mb-1">{title}</Text>
              <Text className="font-inter text-muted text-sm mb-6">{subtitle}</Text>
              {children}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
