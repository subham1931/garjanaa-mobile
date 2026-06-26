import { useEffect } from 'react';
import { View } from 'react-native';
import GarjanaLoader from '@/components/ui/GarjanaLoader';
import { useAuthStore } from '@/store/useAuthStore';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const initialize = useAuthStore((s) => s.initialize);
  const isLoading = useAuthStore((s) => s.isLoading);
  const initialized = useAuthStore((s) => s.initialized);

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (!initialized || isLoading) {
    return (
      <View className="flex-1 bg-light-bg dark:bg-dark-bg">
        <GarjanaLoader />
      </View>
    );
  }

  return <>{children}</>;
}
