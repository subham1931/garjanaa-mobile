import { ActivityIndicator, View } from 'react-native';
import { colors } from '@/theme/colors';

export default function GarjanaLoader({ size = 'large' }: { size?: 'small' | 'large' }) {
  return (
    <View className="flex-1 items-center justify-center py-12">
      <ActivityIndicator size={size} color={colors.saffron} />
    </View>
  );
}
