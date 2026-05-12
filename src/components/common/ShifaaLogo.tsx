import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, Animated } from 'react-native';
import Svg, {
  Defs,
  LinearGradient as SvgGradient,
  Stop,
  Rect,
  Path,
  Circle,
  G,
  ClipPath,
} from 'react-native-svg';
import { Colors } from '../../constants/theme';

// ─── Size config ─────────────────────────────────────────────────────────────
const sizeConfig = {
  small:  { box: 36,  textGap: 8,  nameSize: 17, arSize: 11, lineH: 20 },
  medium: { box: 52,  textGap: 10, nameSize: 22, arSize: 13, lineH: 26 },
  large:  { box: 72,  textGap: 14, nameSize: 28, arSize: 16, lineH: 34 },
  xlarge: { box: 96,  textGap: 16, nameSize: 36, arSize: 20, lineH: 44 },
};

interface ShifaaLogoProps {
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  variant?: 'light' | 'dark' | 'color';
  showText?: boolean;
  style?: ViewStyle;
  animate?: boolean;
}

export const ShifaaLogo: React.FC<ShifaaLogoProps> = ({
  size = 'medium',
  variant = 'color',
  showText = true,
  style,
  animate = false,
}) => {
  const cfg = sizeConfig[size];
  const scaleAnim = useRef(new Animated.Value(animate ? 0.7 : 1)).current;
  const opacityAnim = useRef(new Animated.Value(animate ? 0 : 1)).current;

  useEffect(() => {
    if (!animate) return;
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 8 }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, [animate]);

  const textColor = variant === 'light' ? '#ffffff' : Colors.textPrimary;
  const subColor  = variant === 'light' ? 'rgba(255,255,255,0.65)' : Colors.textSecondary;

  return (
    <Animated.View
      style={[
        styles.wrapper,
        style,
        animate && { opacity: opacityAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      {/* ── Icon Mark ── */}
      <ShifaaMark size={cfg.box} variant={variant} />

      {/* ── Wordmark ── */}
      {showText && (
        <View style={[styles.textBlock, { marginLeft: cfg.textGap }]}>
          <Text
            style={[styles.nameEn, { fontSize: cfg.nameSize, color: textColor }]}
            allowFontScaling={false}
          >
            Shifaa
          </Text>
          <Text
            style={[styles.nameAr, { fontSize: cfg.arSize, color: subColor }]}
            allowFontScaling={false}
          >
            شفاء
          </Text>
        </View>
      )}
    </Animated.View>
  );
};

// ─── The SVG icon mark ────────────────────────────────────────────────────────
interface MarkProps {
  size: number;
  variant: 'light' | 'dark' | 'color';
}

const ShifaaMark: React.FC<MarkProps> = ({ size, variant }) => {
  const r = size * 0.22; // corner radius
  const cx = size / 2;
  const cy = size / 2;

  // Heart path scaled to icon box
  const S = size / 100; // scale factor (design at 100×100)
  const heartPath = buildHeartPath(S, cx, cy);

  // ECG pulse path
  const pulsePath = buildPulsePath(S, size);

  const isLight = variant === 'light';
  const isDark = variant === 'dark';
  const isColor = variant === 'color';

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          {/* Background gradient */}
          <SvgGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={isLight ? 'rgba(255,255,255,0.25)' : isDark ? '#E0F2FE' : '#0EA5E9'} />
            <Stop offset="100%" stopColor={isLight ? 'rgba(255,255,255,0.12)' : isDark ? '#BAE6FD' : '#0369A1'} />
          </SvgGradient>
          {/* Shine gradient */}
          <SvgGradient id="shineGrad" x1="0%" y1="0%" x2="100%" y2="60%">
            <Stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <Stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </SvgGradient>
          {/* Heart gradient */}
          <SvgGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={isLight ? '#ffffff' : isDark ? '#0EA5E9' : '#ffffff'} stopOpacity={isLight ? '0.95' : '1'} />
            <Stop offset="100%" stopColor={isLight ? 'rgba(255,255,255,0.75)' : isDark ? '#0284C7' : 'rgba(255,255,255,0.85)'} />
          </SvgGradient>
          {/* Pulse gradient */}
          <SvgGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={isLight ? 'rgba(255,255,255,0)' : isDark ? 'rgba(14,165,233,0)' : 'rgba(255,255,255,0)'} />
            <Stop offset="30%" stopColor={isLight ? 'rgba(255,255,255,0.5)' : isDark ? 'rgba(14,165,233,0.6)' : 'rgba(255,255,255,0.6)'} />
            <Stop offset="100%" stopColor={isLight ? 'rgba(255,255,255,0)' : isDark ? 'rgba(14,165,233,0)' : 'rgba(255,255,255,0)'} />
          </SvgGradient>
          {/* Clip to rounded square */}
          <ClipPath id="squircle">
            <Rect x="0" y="0" width={size} height={size} rx={r} ry={r} />
          </ClipPath>
        </Defs>

        {/* Background */}
        <Rect x="0" y="0" width={size} height={size} rx={r} ry={r} fill="url(#bgGrad)" />

        {/* Top-left shine */}
        <Rect x="0" y="0" width={size} height={size * 0.6} rx={r} fill="url(#shineGrad)" clipPath="url(#squircle)" />

        {/* Heart */}
        <G clipPath="url(#squircle)">
          <Path d={heartPath} fill="url(#heartGrad)" />

          {/* Cross cut-out on heart */}
          <Rect
            x={cx - size * 0.045}
            y={cy - size * 0.195}
            width={size * 0.09}
            height={size * 0.37}
            rx={size * 0.018}
            fill={isLight ? 'rgba(14,165,233,0.55)' : isDark ? 'rgba(14,165,233,0.35)' : 'rgba(3,105,161,0.45)'}
          />
          <Rect
            x={cx - size * 0.195}
            y={cy - size * 0.045}
            width={size * 0.37}
            height={size * 0.09}
            rx={size * 0.018}
            fill={isLight ? 'rgba(14,165,233,0.55)' : isDark ? 'rgba(14,165,233,0.35)' : 'rgba(3,105,161,0.45)'}
          />

          {/* ECG pulse line */}
          <Path d={pulsePath} stroke="url(#pulseGrad)" strokeWidth={size * 0.028} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </G>

        {/* Border ring */}
        <Rect
          x={0.75} y={0.75}
          width={size - 1.5} height={size - 1.5}
          rx={r - 0.5} ry={r - 0.5}
          fill="none"
          stroke={isLight ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)'}
          strokeWidth={1.5}
        />
      </Svg>
    </View>
  );
};

// ─── Heart path generator ─────────────────────────────────────────────────────
function buildHeartPath(S: number, cx: number, cy: number): string {
  // Design at 100×100, scaled by S, centered at (cx,cy)
  const x = (v: number) => cx + (v - 50) * S;
  const y = (v: number) => cy + (v - 52) * S;

  return [
    `M ${x(50)} ${y(75)}`,
    `C ${x(20)} ${y(60)}, ${x(5)} ${y(42)}, ${x(5)} ${y(32)}`,
    `C ${x(5)} ${y(18)}, ${x(15)} ${y(12)}, ${x(25)} ${y(12)}`,
    `C ${x(35)} ${y(12)}, ${x(44)} ${y(18)}, ${x(50)} ${y(26)}`,
    `C ${x(56)} ${y(18)}, ${x(65)} ${y(12)}, ${x(75)} ${y(12)}`,
    `C ${x(85)} ${y(12)}, ${x(95)} ${y(18)}, ${x(95)} ${y(32)}`,
    `C ${x(95)} ${y(42)}, ${x(80)} ${y(60)}, ${x(50)} ${y(75)}`,
    `Z`,
  ].join(' ');
}

// ─── ECG pulse line generator ─────────────────────────────────────────────────
function buildPulsePath(S: number, size: number): string {
  const y = size * 0.5;
  const x0 = size * 0.15;
  const x1 = size * 0.3;
  const x2 = size * 0.38;
  const x3 = size * 0.44;
  const x4 = size * 0.5;
  const x5 = size * 0.56;
  const x6 = size * 0.62;
  const x7 = size * 0.68;
  const x8 = size * 0.85;

  return [
    `M ${x0} ${y}`,
    `L ${x1} ${y}`,
    `L ${x2} ${y - size * 0.08}`,
    `L ${x3} ${y + size * 0.14}`,
    `L ${x4} ${y - size * 0.18}`,
    `L ${x5} ${y + size * 0.06}`,
    `L ${x6} ${y}`,
    `L ${x8} ${y}`,
  ].join(' ');
}

// ─── Standalone icon (no text, for app icon/splash use) ──────────────────────
export const ShifaaIcon: React.FC<{ size?: number; variant?: 'light' | 'dark' | 'color' }> = ({
  size = 64,
  variant = 'color',
}) => <ShifaaMark size={size} variant={variant} />;

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textBlock: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  nameEn: {
    fontFamily: 'Tajawal_700Bold',
    letterSpacing: 0.8,
    lineHeight: undefined,
  },
  nameAr: {
    fontFamily: 'Tajawal_400Regular',
    letterSpacing: 3,
    marginTop: 1,
  },
});
