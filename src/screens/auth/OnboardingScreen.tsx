import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Animated,
  ViewToken,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { useAuthStore } from '../../store/authStore';

const { width, height } = Dimensions.get('window');

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
}

const slides = [
  {
    id: '1',
    title: 'Find Trusted\nDoctors',
    subtitle:
      'Browse from 500+ verified doctors across all specializations in Kuwait. Read reviews and choose the best fit for you.',
    icon: 'medical' as const,
    iconBg: '#BAE6FD',
    iconColor: Colors.primary,
    gradientColors: ['#EFF6FF', '#DBEAFE'] as [string, string],
    accentColor: Colors.primary,
    illustration: {
      circles: ['#BAE6FD', '#93C5FD', '#60A5FA'],
      icon1: 'heart' as const,
      icon2: 'pulse' as const,
    },
  },
  {
    id: '2',
    title: 'Book Appointments\nEasily',
    subtitle:
      'Schedule appointments in seconds. Choose your preferred date, time, and consultation type — in-person or video.',
    icon: 'calendar' as const,
    iconBg: '#D1FAE5',
    iconColor: Colors.secondary,
    gradientColors: ['#F0FDF4', '#DCFCE7'] as [string, string],
    accentColor: Colors.secondary,
    illustration: {
      circles: ['#D1FAE5', '#6EE7B7', '#34D399'],
      icon1: 'checkmark-circle' as const,
      icon2: 'time' as const,
    },
  },
  {
    id: '3',
    title: 'Video Consultations\nAnytime',
    subtitle:
      'Connect with doctors from the comfort of your home. Secure video calls, prescriptions, and follow-ups all in one place.',
    icon: 'videocam' as const,
    iconBg: '#EDE9FE',
    iconColor: Colors.accent,
    gradientColors: ['#FAF5FF', '#F3E8FF'] as [string, string],
    accentColor: Colors.accent,
    illustration: {
      circles: ['#EDE9FE', '#C4B5FD', '#A78BFA'],
      icon1: 'phone-portrait' as const,
      icon2: 'shield-checkmark' as const,
    },
  },
];

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const setOnboardingSeen = useAuthStore((s) => s.setOnboardingSeen);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = () => {
    setOnboardingSeen();
    navigation.replace('Login');
  };

  const handleSkip = () => {
    setOnboardingSeen();
    navigation.replace('Login');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const renderSlide = ({ item }: { item: typeof slides[0] }) => (
    <View style={[styles.slide, { width }]}>
      <LinearGradient
        colors={item.gradientColors}
        style={styles.illustrationArea}
      >
        <View style={styles.circlesContainer}>
          {item.illustration.circles.map((color, i) => (
            <View
              key={i}
              style={[
                styles.illustrationCircle,
                {
                  width: 120 + i * 60,
                  height: 120 + i * 60,
                  borderRadius: 60 + i * 30,
                  backgroundColor: color,
                  opacity: 0.5 - i * 0.1,
                },
              ]}
            />
          ))}
        </View>

        <View style={[styles.iconMain, { backgroundColor: item.iconBg }]}>
          <Ionicons name={item.icon} size={56} color={item.iconColor} />
        </View>

        <View style={[styles.iconFloating, styles.iconFloat1, { backgroundColor: item.illustration.circles[0] }]}>
          <Ionicons name={item.illustration.icon1} size={20} color={item.iconColor} />
        </View>
        <View style={[styles.iconFloating, styles.iconFloat2, { backgroundColor: item.illustration.circles[1] }]}>
          <Ionicons name={item.illustration.icon2} size={20} color={item.iconColor} />
        </View>
      </LinearGradient>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Skip button */}
      <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef as any}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />

      {/* Content area */}
      <View style={styles.contentArea}>
        <Text style={styles.title}>{slides[currentIndex].title}</Text>
        <Text style={styles.subtitle}>{slides[currentIndex].subtitle}</Text>

        {/* Dots */}
        <View style={styles.dotsContainer}>
          {slides.map((_, index) => {
            const dotWidth = scrollX.interpolate({
              inputRange: [(index - 1) * width, index * width, (index + 1) * width],
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });
            const dotColor = scrollX.interpolate({
              inputRange: [(index - 1) * width, index * width, (index + 1) * width],
              outputRange: [Colors.border, slides[currentIndex].accentColor, Colors.border],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={index}
                style={[styles.dot, { width: dotWidth, backgroundColor: dotColor }]}
              />
            );
          })}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          {currentIndex === slides.length - 1 ? (
            <TouchableOpacity
              onPress={handleGetStarted}
              activeOpacity={0.85}
              style={styles.getStartedBtnWrapper}
            >
              <LinearGradient
                colors={Colors.gradientPrimary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.getStartedBtn}
              >
                <Text style={styles.getStartedText}>Get Started</Text>
                <Ionicons name="arrow-forward" size={18} color={Colors.white} />
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={handleNext}
              activeOpacity={0.85}
              style={styles.nextBtnWrapper}
            >
              <LinearGradient
                colors={[slides[currentIndex].accentColor, slides[currentIndex].accentColor]}
                style={styles.nextBtn}
              >
                <Ionicons name="arrow-forward" size={24} color={Colors.white} />
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  skipBtn: {
    position: 'absolute',
    top: 56,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.circle,
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  skipText: {
    ...Typography.label,
    color: Colors.textSecondary,
  },
  slide: {
    flex: 1,
  },
  illustrationArea: {
    height: height * 0.46,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  circlesContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationCircle: {
    position: 'absolute',
  },
  iconMain: {
    width: 128,
    height: 128,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  iconFloating: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconFloat1: {
    top: '20%',
    right: '15%',
  },
  iconFloat2: {
    bottom: '20%',
    left: '15%',
  },
  contentArea: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    backgroundColor: Colors.white,
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
    lineHeight: 34,
  },
  subtitle: {
    ...Typography.bodyLarge,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    lineHeight: 26,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  actions: {
    marginTop: 'auto',
    marginBottom: Spacing.xxl,
    alignItems: 'center',
  },
  getStartedBtnWrapper: {
    width: '100%',
  },
  getStartedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: BorderRadius.lg,
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  getStartedText: {
    ...Typography.button,
    color: Colors.white,
  },
  nextBtnWrapper: {},
  nextBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
});
