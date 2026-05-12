import React, { useRef } from 'react';
import { Animated, StyleSheet, ViewStyle, Pressable, View } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '../../constants/theme';
import { haptics } from '../../hooks/useHaptics';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'flat' | 'outlined';
  padding?: number;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  animatePress?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
  padding = Spacing.base,
  accessibilityLabel,
  accessibilityHint,
  animatePress = true,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (!animatePress) return;
    Animated.spring(scale, { toValue: 0.975, useNativeDriver: true, speed: 50, bounciness: 0 }).start();
  };

  const handlePressOut = () => {
    if (!animatePress) return;
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 4 }).start();
  };

  const variantStyles: Record<string, ViewStyle> = {
    default: { backgroundColor: Colors.card, ...Shadows.medium },
    elevated: { backgroundColor: Colors.card, ...Shadows.large },
    flat: { backgroundColor: Colors.card },
    outlined: { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border },
  };

  const containerStyle = [styles.card, variantStyles[variant], { padding }, style];

  if (onPress) {
    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        <Pressable
          onPress={() => { haptics.light(); onPress(); }}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          accessible
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={accessibilityHint}
          style={containerStyle}
        >
          {children}
        </Pressable>
      </Animated.View>
    );
  }

  return <View style={containerStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: { borderRadius: BorderRadius.md, overflow: 'hidden' },
});
