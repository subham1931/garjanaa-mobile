import { View, Text } from 'react-native';
import { Avatar } from 'react-native-paper';
import clsx from 'clsx';
import { colors } from '@/theme/colors';

interface GarjanaAvatarProps {
  src?: string | null;
  name: string;
  size?: number;
  online?: boolean;
  className?: string;
}

export default function GarjanaAvatar({
  src,
  name,
  size = 44,
  online,
  className,
}: GarjanaAvatarProps) {
  const initial = name[0]?.toUpperCase() ?? '?';

  return (
    <View className={clsx('relative', className)}>
      {src ? (
        <Avatar.Image size={size} source={{ uri: src }} />
      ) : (
        <Avatar.Text
          size={size}
          label={initial}
          style={{ backgroundColor: colors.saffron }}
          labelStyle={{ fontFamily: 'Poppins_700Bold', fontWeight: '700' }}
        />
      )}
      {online !== undefined && (
        <View
          className={clsx(
            'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-dark-surface',
            online ? 'bg-india-green' : 'bg-gray-400'
          )}
        />
      )}
    </View>
  );
}

export function GarjanaLogoMark({ size = 40 }: { size?: number }) {
  return (
    <View
      className="rounded-lg bg-dark-surface/80 border border-white/10 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <Text className="font-poppins text-saffron" style={{ fontSize: size * 0.45 }}>
        ग
      </Text>
    </View>
  );
}
