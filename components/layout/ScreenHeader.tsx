import { View, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
}

export default function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  const { colors } = useTheme();

  return (
    <View
      className="px-4 py-3 border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-surface"
      style={{ borderBottomColor: colors.border }}
    >
      <Text className="font-poppins text-xl dark:text-white">{title}</Text>
      {subtitle && (
        <Text className="font-inter text-muted text-sm mt-0.5">{subtitle}</Text>
      )}
    </View>
  );
}
