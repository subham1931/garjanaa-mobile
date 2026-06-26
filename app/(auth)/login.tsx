import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Link, router } from 'expo-router';
import { TextInput } from 'react-native-paper';
import AuthShell from '@/components/auth/AuthShell';
import GarjanaButton from '@/components/ui/GarjanaButton';
import { getSignInErrorMessage } from '@/lib/authErrors';
import { useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/theme/colors';

export default function LoginScreen() {
  const setUser = useAuthStore((s) => s.setUser);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!identifier.trim() || !password.trim()) {
      setError('Please enter your email/username and password.');
      return;
    }

    setLoading(true);
    setError('');

    // Demo login — wire to /api/auth when backend is reachable
    await new Promise((r) => setTimeout(r, 800));

    setUser({
      id: 'demo-user',
      name: 'Demo User',
      username: identifier.includes('@') ? identifier.split('@')[0] : identifier,
      email: identifier.includes('@') ? identifier : `${identifier}@garjanaa.in`,
    });

    setLoading(false);
    router.replace('/(tabs)/home');
  };

  return (
    <AuthShell title="Welcome back" subtitle="Log in to continue your Garjana journey">
      <View className="gap-4">
        <TextInput
          label="Email or username"
          value={identifier}
          onChangeText={setIdentifier}
          mode="outlined"
          autoCapitalize="none"
          outlineColor={colors.darkBorder}
          activeOutlineColor={colors.saffron}
          textColor="#fff"
          theme={{ colors: { onSurfaceVariant: colors.muted, background: colors.darkSurface } }}
        />
        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          secureTextEntry
          outlineColor={colors.darkBorder}
          activeOutlineColor={colors.saffron}
          textColor="#fff"
          theme={{ colors: { onSurfaceVariant: colors.muted, background: colors.darkSurface } }}
        />

        {error ? (
          <Text className="font-inter text-red-400 text-sm">{getSignInErrorMessage(error)}</Text>
        ) : null}

        <GarjanaButton fullWidth loading={loading} onPress={handleLogin}>
          Log in
        </GarjanaButton>

        <View className="flex-row justify-center gap-1 pt-2">
          <Text className="font-inter text-muted text-sm">New to Garjanaa?</Text>
          <Link href="/(auth)/register" asChild>
            <Pressable>
              <Text className="font-inter-semibold text-saffron text-sm">Sign up</Text>
            </Pressable>
          </Link>
        </View>

        <Link href="/" asChild>
          <Pressable className="py-2">
            <Text className="font-inter text-muted text-center text-sm">← Back to welcome</Text>
          </Pressable>
        </Link>
      </View>
    </AuthShell>
  );
}
