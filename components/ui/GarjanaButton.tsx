import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, type PressableProps, type ViewStyle } from 'react-native';
import { colors } from '@/theme/colors';

type GarjanaButtonVariant = 'contained' | 'outlined' | 'text';

interface GarjanaButtonProps extends Omit<PressableProps, 'children'> {
  children: string;
  variant?: GarjanaButtonVariant;
  fullWidth?: boolean;
  loading?: boolean;
  /** Use on dark backgrounds (welcome screen) */
  onDark?: boolean;
}

const BUTTON_HEIGHT = 52;
const BUTTON_RADIUS = 14;

const GarjanaButton = React.forwardRef<React.ComponentRef<typeof Pressable>, GarjanaButtonProps>(
  function GarjanaButton(
    {
      children,
      variant = 'contained',
      fullWidth = false,
      loading = false,
      onDark = false,
      disabled,
      style,
      ...props
    },
    ref
  ) {
    const isDisabled = disabled || loading;

    const fullWidthStyle: ViewStyle = fullWidth
      ? { alignSelf: 'stretch', width: '100%' }
      : {};

    const labelStyle = {
      fontSize: 16,
      lineHeight: 22,
      textAlign: 'center' as const,
    };

    if (variant === 'contained') {
      return (
        <Pressable
          ref={ref}
          disabled={isDisabled}
          style={({ pressed }) => [
            {
              borderRadius: BUTTON_RADIUS,
              overflow: 'hidden',
              opacity: isDisabled ? 0.6 : pressed ? 0.9 : 1,
            },
            fullWidthStyle,
            style as ViewStyle,
          ]}
          {...props}
        >
          <LinearGradient
            colors={[colors.saffron, colors.saffronDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              height: BUTTON_HEIGHT,
              paddingHorizontal: 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                ...labelStyle,
                color: '#FFFFFF',
                fontFamily: 'Poppins_700Bold',
              }}
            >
              {loading ? 'Please wait…' : children}
            </Text>
          </LinearGradient>
        </Pressable>
      );
    }

    if (variant === 'outlined') {
      return (
        <Pressable
          ref={ref}
          disabled={isDisabled}
          style={({ pressed }) => [
            {
              height: BUTTON_HEIGHT,
              paddingHorizontal: 24,
              borderRadius: BUTTON_RADIUS,
              borderWidth: 1.5,
              borderColor: onDark ? 'rgba(255,255,255,0.2)' : colors.saffron,
              backgroundColor: pressed
                ? onDark
                  ? 'rgba(255,153,51,0.08)'
                  : 'rgba(255,153,51,0.06)'
                : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: isDisabled ? 0.6 : 1,
            },
            fullWidthStyle,
            style as ViewStyle,
          ]}
          {...props}
        >
          <Text
            style={{
              ...labelStyle,
              color: onDark ? '#FFFFFF' : colors.saffron,
              fontFamily: 'Poppins_600SemiBold',
            }}
          >
            {children}
          </Text>
        </Pressable>
      );
    }

    return (
      <Pressable
        ref={ref}
        disabled={isDisabled}
        style={({ pressed }) => [
          {
            height: BUTTON_HEIGHT,
            paddingHorizontal: 24,
            borderRadius: BUTTON_RADIUS,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: pressed ? 'rgba(255,153,51,0.08)' : 'transparent',
            opacity: isDisabled ? 0.6 : 1,
          },
          fullWidthStyle,
          style as ViewStyle,
        ]}
        {...props}
      >
        <Text
          style={{
            ...labelStyle,
            color: colors.saffron,
            fontFamily: 'Poppins_600SemiBold',
          }}
        >
          {children}
        </Text>
      </Pressable>
    );
  }
);

export default GarjanaButton;

export function GarjanaIconButton({
  children,
  style,
  ...props
}: PressableProps & { children: React.ReactNode }) {
  return (
    <Pressable
      style={[
        {
          width: 56,
          height: 56,
          borderRadius: 9999,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style as ViewStyle,
      ]}
      {...props}
    >
      {children}
    </Pressable>
  );
}

export function GarjanaFAB({
  onPress,
  icon,
}: {
  onPress: () => void;
  icon: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        position: 'absolute',
        bottom: 96,
        right: 16,
        zIndex: 50,
        transform: [{ scale: pressed ? 0.95 : 1 }],
      })}
    >
      <LinearGradient
        colors={[colors.saffron, colors.green]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: 56,
          height: 56,
          borderRadius: 9999,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </LinearGradient>
    </Pressable>
  );
}
