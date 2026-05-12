import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Animated, Linking, Alert, Vibration,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { AR } from '../../constants/arabic';

const EMERGENCY_NUMBERS = [
  { id: 'ambulance', label: AR.ambulance, icon: 'medkit', number: '112', color: Colors.error, bg: Colors.errorLight },
  { id: 'police', label: AR.police, icon: 'shield', number: '112', color: '#1E40AF', bg: '#DBEAFE' },
  { id: 'fire', label: AR.fireDept, icon: 'flame', number: '112', color: '#EA580C', bg: '#FED7AA' },
  { id: 'poison', label: AR.poisonControl, icon: 'warning', number: '180', color: '#7C3AED', bg: '#EDE9FE' },
];

const NEARBY_HOSPITALS = [
  { name: 'مستشفى الأميري', distance: '1.2 كم', address: 'شرق، الكويت', available: true },
  { name: 'مستشفى مبارك الكبير', distance: '3.5 كم', address: 'الجابرية، محافظة حولي', available: true },
  { name: 'مستشفى الصباح', distance: '5.1 كم', address: 'شويخ الصحية', available: true },
  { name: 'مستشفى الفروانية', distance: '8.4 كم', address: 'الفروانية', available: false },
];

const FIRST_AID_TIPS = [
  { icon: '❤️', title: 'توقف القلب (CPR)', steps: ['اتصل بـ 112 أولاً', 'ضع يديك على مركز الصدر', 'اضغط بعمق 5-6 سم', '30 ضغطة ثم نفسان'] },
  { icon: '🫁', title: 'الاختناق', steps: ['انحنِ للأمام', '5 ضربات على الظهر', 'اضغط على البطن للأعلى (هايملك)', 'استمر حتى يخرج الجسم الغريب'] },
  { icon: '🩹', title: 'نزيف حاد', steps: ['اضغط على الجرح بقوة', 'ارفع الطرف للأعلى', 'لا تزيل الضماد إذا أصبح مبللاً', 'اتصل بـ 112'] },
  { icon: '🔥', title: 'الحروق', steps: ['أبعد عن مصدر الحرارة', 'ماء بارد لمدة 20 دقيقة', 'لا تضع معجون الأسنان أو الزيت', 'اطلب المساعدة للحروق الكبيرة'] },
];

export const EmergencyScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [sosPressed, setSosPressed] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startSOS = () => {
    setSosPressed(true);
    Vibration.vibrate([0, 300, 200, 300]);
    let count = 3;
    setCountdown(count);

    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.15, duration: 400, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      ])
    ).start();

    countdownRef.current = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count === 0) {
        clearInterval(countdownRef.current!);
        setCountdown(null);
        setSosPressed(false);
        scaleAnim.stopAnimation();
        scaleAnim.setValue(1);
        Linking.openURL('tel:112');
      }
    }, 1000);
  };

  const cancelSOS = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setCountdown(null);
    setSosPressed(false);
    scaleAnim.stopAnimation();
    scaleAnim.setValue(1);
    Vibration.cancel();
  };

  const callNumber = (number: string) => {
    Alert.alert('اتصال طارئ', `هل تريد الاتصال بـ ${number}؟`, [
      { text: 'إلغاء', style: 'cancel' },
      { text: 'اتصال', style: 'destructive', onPress: () => Linking.openURL(`tel:${number}`) },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#DC2626', '#B91C1C']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{AR.emergencyTitle}</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>

        {/* SOS Button */}
        <View style={styles.sosSection}>
          <Text style={styles.sosHint}>{AR.holdToCall}</Text>
          <Animated.View style={[styles.sosPulse, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
              onLongPress={startSOS}
              onPress={sosPressed ? cancelSOS : undefined}
              style={styles.sosBtn}
              activeOpacity={0.85}
              delayLongPress={500}
            >
              <Ionicons name="warning" size={44} color={Colors.white} />
              <Text style={styles.sosText}>
                {countdown !== null ? countdown.toString() : AR.sosButton}
              </Text>
              {sosPressed && (
                <Text style={styles.sosCancelHint}>اضغط للإلغاء</Text>
              )}
            </TouchableOpacity>
          </Animated.View>
          <Text style={styles.sosSubHint}>اضغط مطولاً نصف ثانية للاتصال الفوري بـ 112</Text>
        </View>

        {/* Emergency Numbers */}
        <Text style={styles.sectionTitle}>أرقام الطوارئ</Text>
        <View style={styles.emergencyGrid}>
          {EMERGENCY_NUMBERS.map(item => (
            <TouchableOpacity
              key={item.id}
              onPress={() => callNumber(item.number)}
              style={[styles.emergencyCard, { borderColor: item.color + '40' }]}
              activeOpacity={0.8}
            >
              <View style={[styles.emergencyIcon, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon as any} size={26} color={item.color} />
              </View>
              <Text style={[styles.emergencyLabel, { color: item.color }]}>{item.label}</Text>
              <Text style={styles.emergencyNumber}>{item.number}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nearby Hospitals */}
        <Text style={styles.sectionTitle}>{AR.nearbyHospitals}</Text>
        <View style={styles.hospitalsList}>
          {NEARBY_HOSPITALS.map((h, i) => (
            <View key={i} style={[styles.hospitalCard, i < NEARBY_HOSPITALS.length - 1 && styles.hospitalBorder]}>
              <View style={[styles.hospitalDot, { backgroundColor: h.available ? Colors.secondary : Colors.textMuted }]} />
              <View style={styles.hospitalInfo}>
                <Text style={styles.hospitalName}>{h.name}</Text>
                <Text style={styles.hospitalAddress}>{h.address}</Text>
              </View>
              <View style={styles.hospitalRight}>
                <Text style={styles.hospitalDistance}>{h.distance}</Text>
                <Text style={[styles.hospitalStatus, { color: h.available ? Colors.secondary : Colors.textMuted }]}>
                  {h.available ? 'متاح' : 'مزدحم'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* First Aid Guide */}
        <Text style={styles.sectionTitle}>دليل الإسعافات الأولية</Text>
        {FIRST_AID_TIPS.map((tip, i) => (
          <View key={i} style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipIcon}>{tip.icon}</Text>
              <Text style={styles.tipTitle}>{tip.title}</Text>
            </View>
            {tip.steps.map((step, j) => (
              <View key={j} style={styles.tipStep}>
                <View style={styles.tipStepNum}>
                  <Text style={styles.tipStepNumText}>{j + 1}</Text>
                </View>
                <Text style={styles.tipStepText}>{step}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={styles.disclaimer}>
          <Ionicons name="information-circle-outline" size={16} color={Colors.warning} />
          <Text style={styles.disclaimerText}>
            في حالة الطوارئ الحقيقية، اتصل بـ 112 فوراً ولا تعتمد على هذا التطبيق وحده.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 16, paddingHorizontal: Spacing.xl,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.white },
  content: { padding: Spacing.xl, gap: Spacing.lg, paddingBottom: 40 },
  sosSection: { alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.md },
  sosHint: { ...Typography.body, color: Colors.textSecondary },
  sosPulse: {
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: Colors.errorLight, alignItems: 'center', justifyContent: 'center',
  },
  sosBtn: {
    width: 140, height: 140, borderRadius: 70, backgroundColor: Colors.error,
    alignItems: 'center', justifyContent: 'center', gap: 6,
    ...Shadows.primary,
    shadowColor: Colors.error,
  },
  sosText: { ...Typography.h4, color: Colors.white },
  sosCancelHint: { ...Typography.caption, color: 'rgba(255,255,255,0.8)' },
  sosSubHint: { ...Typography.bodySmall, color: Colors.textMuted, textAlign: 'center' },
  sectionTitle: { ...Typography.h5, color: Colors.textPrimary },
  emergencyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  emergencyCard: {
    width: '47%', backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, alignItems: 'center', gap: Spacing.sm,
    borderWidth: 1.5, ...Shadows.small,
  },
  emergencyIcon: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  emergencyLabel: { ...Typography.label },
  emergencyNumber: { ...Typography.h4, color: Colors.textPrimary },
  hospitalsList: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, ...Shadows.small, overflow: 'hidden' },
  hospitalCard: { flexDirection: 'row', alignItems: 'center', padding: Spacing.base, gap: Spacing.md },
  hospitalBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  hospitalDot: { width: 10, height: 10, borderRadius: 5 },
  hospitalInfo: { flex: 1 },
  hospitalName: { ...Typography.label, color: Colors.textPrimary },
  hospitalAddress: { ...Typography.bodySmall, color: Colors.textSecondary },
  hospitalRight: { alignItems: 'flex-end', gap: 2 },
  hospitalDistance: { ...Typography.bodySmall, color: Colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  hospitalStatus: { ...Typography.caption, fontFamily: 'Tajawal_500Medium' },
  tipCard: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, gap: Spacing.sm, ...Shadows.small,
  },
  tipHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  tipIcon: { fontSize: 24 },
  tipTitle: { ...Typography.h5, color: Colors.textPrimary },
  tipStep: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  tipStepNum: {
    width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.errorLight,
    alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  tipStepNumText: { fontSize: 11, fontFamily: 'Tajawal_700Bold', color: Colors.error },
  tipStepText: { ...Typography.body, color: Colors.textSecondary, flex: 1, lineHeight: 22 },
  disclaimer: {
    flexDirection: 'row', gap: Spacing.sm,
    backgroundColor: Colors.warningLight, borderRadius: BorderRadius.md, padding: Spacing.md,
  },
  disclaimerText: { ...Typography.bodySmall, color: Colors.textSecondary, flex: 1, lineHeight: 20 },
});
