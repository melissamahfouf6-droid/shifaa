import React, { useRef } from 'react';
import {
  Animated,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, BorderRadius, Shadows, Spacing, Duration, MIN_TOUCH_TARGET } from '../../constants/theme';
import { haptics } from '../../hooks/useHaptics';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
  accessibilityLabel?: string;
  haptic?: 'light' | 'medium' | 'heavy' | 'success' | 'none';
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
  fullWidth = true,
  accessibilityLabel,
  haptic = 'light',
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.965,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 4,
    }).start();
  };

  const handlePress = () => {
    if (haptic !== 'none') haptics[haptic]();
    onPress();
  };

  const sizeStyles = {
    small: { height: MIN_TOUCH_TARGET, paddingHorizontal: Spacing.md },
    medium: { height: MIN_TOUCH_TARGET + 4, paddingHorizontal: Spacing.lg },
    large: { height: 56, paddingHorizontal: Spacing.xl },
  };

  const textSizes = {
    small: Typography.buttonSmall,
    medium: Typography.button,
    large: { ...Typography.button, fontSize: 17 },
  };

  const content = loading ? (
    <ActivityIndicator
      color={variant === 'primary' || variant === 'success' ? Colors.white : Colors.primary}
      size="small"
    />
  ) : (
    <View style={styles.content}>
      {icon && iconPosition === 'left' && <View style={styles.iconLeft}>{icon}</View>}
      <Text
        style={[
          variant === 'primary' || variant === 'success' ? styles.primaryText : styles.text,
          textSizes[size],
          { color: disabled ? Colors.textMuted : getTextColor(variant) },
          textStyle,
        ]}
        allowFontScaling={false}
      >
        {title}
      </Text>
      {icon && iconPosition === 'right' && <View style={styles.iconRight}>{icon}</View>}
    </View>
  );

  if (variant === 'primary') {
    return (
      <Animated.View style={[fullWidth && styles.fullWidth, { transform: [{ scale }] }, style]}>
        <Pressable
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled || loading}
          accessible
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel || title}
          accessibilityState={{ disabled: disabled || loading, busy: loading }}
        >
          <LinearGradient
            colors={disabled ? ['#94A3B8', '#94A3B8'] : Colors.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.base, sizeStyles[size], !disabled && Shadows.primary, { borderRadius: BorderRadius.lg }]}
          >
            {content}
          </LinearGradient>
        </Pressable>
      </Animated.View>
    );
  }

  if (variant === 'success') {
    return (
      <Animated.View style={[fullWidth && styles.fullWidth, { transform: [{ scale }] }, style]}>
        <Pressable
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled || loading}
          accessible
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel || title}
          accessibilityState={{ disabled: disabled || loading, busy: loading }}
        >
          <LinearGradient
            colors={disabled ? ['#94A3B8', '#94A3B8'] : Colors.gradientSuccess}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.base, sizeStyles[size], !disabled && Shadows.success, { borderRadius: BorderRadius.lg }]}
          >
            {content}
          </LinearGradient>
        </Pressable>
      </Animated.View>
    );
  }

  const variantStyles: Record<string, ViewStyle> = {
    secondary: { backgroundColor: Colors.secondaryLight, borderRadius: BorderRadius.lg },
    outline: {
      backgroundColor: 'transparent',
      borderRadius: BorderRadius.lg,
      borderWidth: 1.5,
      borderColor: Colors.primary,
    },
    ghost: { backgroundColor: 'transparent', borderRadius: BorderRadius.lg },
    danger: { backgroundColor: Colors.errorLight, borderRadius: BorderRadius.lg },
  };

  return (
    <Animated.View style={[fullWidth && styles.fullWidth, { transform: [{ scale }] }, style]}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        accessible
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || title}
        accessibilityState={{ disabled: disabled || loading, busy: loading }}
        style={[
          styles.base,
          sizeStyles[size],
          variantStyles[variant],
          disabled && styles.disabled,
        ]}
      >
        {content}
      </Pressable>
    </Animated.View>
  );
};

function getTextColor(variant: string): string {
  const map: Record<string, string> = {
    primary: Colors.white,
    success: Colors.white,
    secondary: Colors.secondary,
    outline: Colors.primary,
    ghost: Colors.primary,
    danger: Colors.error,
  };
  return map[variant] ?? Colors.primary;
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  fullWidth: { width: '100%' },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: Colors.white, textAlign: 'center' },
  text: { textAlign: 'center' },
  disabled: { opacity: 0.45 },
  iconLeft: { marginRight: Spacing.sm },
  iconRight: { marginLeft: Spacing.sm },
});
