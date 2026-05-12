import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { Colors } from '../../constants/theme';

interface Props {
  size?: number;
  color?: string;
  onComplete?: () => void;
}

export const AnimatedCheckmark: React.FC<Props> = ({
  size = 80,
  color = Colors.success,
  onComplete,
}) => {
  const circleScale = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(circleScale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 18,
        bounciness: 10,
      }),
      Animated.parallel([
        Animated.timing(checkOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.spring(checkScale, {
          toValue: 1,
          useNativeDriver: true,
          speed: 20,
          bounciness: 8,
        }),
      ]),
    ]).start(() => onComplete?.());
  }, []);

  const r = size / 2;
  const checkSize = size * 0.4;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: r,
            backgroundColor: color + '20',
            borderColor: color,
            transform: [{ scale: circleScale }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.check,
          { opacity: checkOpacity, transform: [{ scale: checkScale }] },
        ]}
      >
        {/* Checkmark using two rectangles */}
        <View style={[styles.checkShort, { backgroundColor: color, width: checkSize * 0.45, height: checkSize * 0.18 }]} />
        <View style={[styles.checkLong, { backgroundColor: color, width: checkSize, height: checkSize * 0.18 }]} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  circle: { position: 'absolute', borderWidth: 2.5 },
  check: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    transform: [{ rotate: '-45deg' }],
  },
  checkShort: { borderRadius: 2, marginRight: -2 },
  checkLong: { borderRadius: 2, transform: [{ rotate: '90deg' }, { translateY: -6 }] },
});
