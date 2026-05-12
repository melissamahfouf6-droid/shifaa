import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/theme';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { ShifaaLogo } from '../../components/common/ShifaaLogo';

const { width, height } = Dimensions.get('window');

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
}

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 45,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#0EA5E9', '#0284C7', '#1E3A5F']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Decorative circles */}
      <View style={[styles.circle, styles.circle1]} />
      <View style={[styles.circle, styles.circle2]} />
      <View style={[styles.circle, styles.circle3]} />

      {/* Animated logo */}
      <Animated.View
        style={[
          styles.logoWrapper,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        {/* Glow ring */}
        <View style={styles.glowRing} />
        <ShifaaLogo size="xlarge" variant="light" showText={false} />
      </Animated.View>

      {/* App name */}
      <Animated.View style={{ opacity: logoOpacity, alignItems: 'center', marginTop: 24 }}>
        <Text style={styles.appName}>Shifaa</Text>
        <Text style={styles.appNameAr}>شفاء</Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Your Health, Our Priority
      </Animated.Text>

      {/* Bottom dot indicator */}
      <View style={styles.bottomDots}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={[styles.dot, i === 1 && styles.dotActive]} />
        ))}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  circle1: {
    width: width * 0.85,
    height: width * 0.85,
    top: -width * 0.18,
    right: -width * 0.22,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  circle2: {
    width: width * 0.65,
    height: width * 0.65,
    bottom: -width * 0.08,
    left: -width * 0.12,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  circle3: {
    width: width * 0.35,
    height: width * 0.35,
    bottom: height * 0.28,
    right: width * 0.06,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  glowRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  appName: {
    fontSize: 38,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 2,
  },
  appNameAr: {
    fontSize: 17,
    fontWeight: '400',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 6,
    marginTop: 4,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 14,
    letterSpacing: 1,
  },
  bottomDots: {
    position: 'absolute',
    bottom: 52,
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotActive: {
    width: 24,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
});
