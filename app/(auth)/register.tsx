import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Link, router } from 'expo-router';
import { TextInput } from 'react-native-paper';
import AuthShell from '@/components/auth/AuthShell';
import GarjanaButton from '@/components/ui/GarjanaButton';
import { useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/theme/colors';

export default function RegisterScreen() {
  const signUp = useAuthStore((s) => s.signUp);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await signUp({
        name: name.trim(),
        username: username.trim().replace(/^@/, '').toLowerCase(),
        email: email.trim().toLowerCase(),
        password,
      });
      router.replace('/(tabs)/home');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputTheme = {
    colors: { onSurfaceVariant: colors.muted, background: colors.darkSurface },
  };

  return (
    <AuthShell title="Join Garjanaa" subtitle="Create your account and raise your voice">
      <View className="gap-4">
        <TextInput
          label="Full name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          outlineColor={colors.darkBorder}
          activeOutlineColor={colors.saffron}
          textColor="#fff"
          theme={inputTheme}
        />
        <TextInput
          label="Username"
          value={username}
          onChangeText={setUsername}
          mode="outlined"
          autoCapitalize="none"
          outlineColor={colors.darkBorder}
          activeOutlineColor={colors.saffron}
          textColor="#fff"
          theme={inputTheme}
        />
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          autoCapitalize="none"
          keyboardType="email-address"
          outlineColor={colors.darkBorder}
          activeOutlineColor={colors.saffron}
          textColor="#fff"
          theme={inputTheme}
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
          theme={inputTheme}
        />

        {error ? <Text className="font-inter text-red-400 text-sm">{error}</Text> : null}

        <GarjanaButton fullWidth loading={loading} onPress={handleRegister}>
          Create account
        </GarjanaButton>

        <View className="flex-row justify-center gap-1 pt-2">
          <Text className="font-inter text-muted text-sm">Already have an account?</Text>
          <Link href="/(auth)/login" asChild>
            <Pressable>
              <Text className="font-inter-semibold text-saffron text-sm">Log in</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </AuthShell>
  );
}
