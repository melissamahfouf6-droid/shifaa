import React, { useRef } from 'react';
import { Animated, Pressable, ViewStyle } from 'react-native';
import { haptics } from '../../hooks/useHaptics';

interface Props {
  children: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
  scale?: number;
  haptic?: 'light' | 'medium' | 'heavy' | 'none';
  accessibilityLabel?: string;
  accessibilityHint?: string;
  disabled?: boolean;
}

export const PressableScale: React.FC<Props> = ({
  children,
  onPress,
  style,
  scale: targetScale = 0.96,
  haptic = 'light',
  accessibilityLabel,
  accessibilityHint,
  disabled = false,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () =>
    Animated.spring(scale, { toValue: targetScale, useNativeDriver: true, speed: 50, bounciness: 0 }).start();

  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 4 }).start();

  const handlePress = () => {
    if (haptic !== 'none') haptics[haptic]();
    onPress();
  };

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <Pressable
        onPress={handlePress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        disabled={disabled}
        accessible
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        style={{ flex: 1 }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
};
