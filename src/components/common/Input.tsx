import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
  Animated,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, BorderRadius, Spacing, Shadows, MIN_TOUCH_TARGET } from '../../constants/theme';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
  hint?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  rightIcon,
  leftIcon,
  isPassword = false,
  containerStyle,
  hint,
  value,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const prevError = useRef<string | undefined>(undefined);

  // Shake when a new error arrives
  useEffect(() => {
    if (error && error !== prevError.current) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -6, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
    prevError.current = error;
  }, [error]);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    Animated.timing(animatedLabel, { toValue: 1, duration: 150, useNativeDriver: false }).start();
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    if (!value) {
      Animated.timing(animatedLabel, { toValue: 0, duration: 150, useNativeDriver: false }).start();
    }
    onBlur?.(e);
  };

  const labelTop = animatedLabel.interpolate({ inputRange: [0, 1], outputRange: [17, -9] });
  const labelFontSize = animatedLabel.interpolate({ inputRange: [0, 1], outputRange: [15, 12] });
  const labelColor = error ? Colors.error : isFocused ? Colors.primary : Colors.textSecondary;

  return (
    <Animated.View style={[styles.wrapper, containerStyle, { transform: [{ translateX: shakeAnim }] }]}>
      <View
        style={[
          styles.container,
          isFocused && styles.focused,
          error ? styles.errorBorder : null,
        ]}
        accessible
        accessibilityLabel={label}
        accessibilityHint={hint}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <View style={styles.inputWrapper}>
          <Animated.Text
            style={[
              styles.label,
              {
                top: labelTop,
                fontSize: labelFontSize,
                color: labelColor,
                backgroundColor: isFocused || value ? Colors.white : 'transparent',
                paddingHorizontal: isFocused || value ? 4 : 0,
              },
            ]}
            allowFontScaling={false}
          >
            {label}
          </Animated.Text>
          <TextInput
            style={[styles.input, leftIcon ? styles.inputWithLeft : undefined]}
            value={value}
            onFocus={handleFocus}
            onBlur={handleBlur}
            secureTextEntry={isPassword && !showPassword}
            placeholderTextColor={Colors.textMuted}
            selectionColor={Colors.primary}
            accessibilityLabel={label}
            accessibilityState={{ disabled: props.editable === false }}
            maxFontSizeMultiplier={1.3}
            {...props}
          />
        </View>

        {isPassword ? (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.rightIconTouch}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityLabel={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          >
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={styles.rightIconTouch}>{rightIcon}</View>
        ) : null}
      </View>

      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={13} color={Colors.error} />
          <Text style={styles.errorText} accessibilityRole="alert" allowFontScaling={false}>
            {error}
          </Text>
        </View>
      ) : hint ? (
        <Text style={styles.hint} allowFontScaling={false}>{hint}</Text>
      ) : null}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: Spacing.base },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.base,
    minHeight: MIN_TOUCH_TARGET + 12, // 60px — comfortable for Arabic text
    ...Shadows.small,
  },
  focused: { borderColor: Colors.primary, ...Shadows.small },
  errorBorder: { borderColor: Colors.error },
  inputWrapper: { flex: 1, position: 'relative', justifyContent: 'center' },
  label: { position: 'absolute', fontFamily: 'Tajawal_500Medium', zIndex: 1 },
  input: {
    ...Typography.bodyLarge,
    color: Colors.textPrimary,
    paddingTop: 18,
    paddingBottom: 6,
    paddingHorizontal: 0,
    flex: 1,
    minHeight: 48,
  },
  inputWithLeft: { marginLeft: 4 },
  leftIcon: { marginRight: Spacing.sm },
  rightIconTouch: {
    marginLeft: Spacing.sm,
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 4,
  },
  errorText: { ...Typography.bodySmall, color: Colors.error, flex: 1 },
  hint: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 4, marginLeft: 2 },
});
