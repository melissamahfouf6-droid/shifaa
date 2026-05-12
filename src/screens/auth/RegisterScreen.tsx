import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri } from 'expo-auth-session';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { ShifaaLogo } from '../../components/common/ShifaaLogo';
import { useAuthStore } from '../../store/authStore';
import { validateEmail, validatePassword, validatePhone, validateName } from '../../utils/validation';

WebBrowser.maybeCompleteAuthSession();

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Register'>;
}

const steps = ['Basic Info', 'Role', 'Details'];

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    bloodType: '',
    specialization: '',
    licenseNumber: '',
    experience: '',
    fee: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [agreed, setAgreed] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);
  const { register, loginWithApple, loginWithGoogle, isLoading } = useAuthStore();

  const [googleRequest, , promptGoogleAsync] = Google.useAuthRequest({
    clientId: 'YOUR_GOOGLE_WEB_CLIENT_ID.apps.googleusercontent.com',
    iosClientId: 'YOUR_GOOGLE_IOS_CLIENT_ID.apps.googleusercontent.com',
    redirectUri: makeRedirectUri({ scheme: 'shifaa' }),
  });

  const handleApple = async () => {
    try {
      setAppleLoading(true);
      await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      await loginWithApple();
    } catch (e: any) {
      if (e.code !== 'ERR_REQUEST_CANCELED') {
        Alert.alert('Apple Sign Up Failed', 'Please try again.');
      }
    } finally {
      setAppleLoading(false);
    }
  };

  const handleGoogle = async () => {
    const result = await promptGoogleAsync();
    if (result?.type === 'success') {
      await loginWithGoogle();
    } else if (result?.type === 'error') {
      Alert.alert('Google Sign Up Failed', 'Please try again.');
    }
  };

  const update = (key: string, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validateStep0 = () => {
    const e: Record<string, string> = {};
    const firstErr = validateName(form.firstName);
    const lastErr = validateName(form.lastName);
    const emailErr = validateEmail(form.email);
    const phoneErr = validatePhone(form.phone);
    const passErr = validatePassword(form.password);
    if (firstErr) e.firstName = firstErr;
    if (lastErr) e.lastName = lastErr;
    if (emailErr) e.email = emailErr;
    if (phoneErr) e.phone = phoneErr;
    if (passErr) e.password = passErr;
    if (form.password !== form.confirmPassword) e.confirmPassword = 'كلمتا المرور غير متطابقتين';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    if (!agreed) {
      setErrors({ agreed: 'يجب الموافقة على الشروط والأحكام' });
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return;
    if (step < 2) setStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    await register({ ...form as any, role });
  };

  const genders = ['Male', 'Female'];
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const specializations = ['Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'General Physician', 'Dentistry', 'Psychiatry', 'ENT'];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={['#0EA5E9', '#0284C7']}
        style={[styles.header, { paddingTop: insets.top + 8 }]}
      >
        <TouchableOpacity onPress={() => step > 0 ? setStep(s => s - 1) : navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Account</Text>
        <Text style={styles.headerSubtitle}>Step {step + 1} of {steps.length} · {steps[step]}</Text>

        {/* Progress */}
        <View style={styles.progressBar}>
          {steps.map((_, i) => (
            <View
              key={i}
              style={[styles.progressSegment, { backgroundColor: i <= step ? Colors.white : 'rgba(255,255,255,0.3)' }]}
            />
          ))}
        </View>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

          {step === 0 && (
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Create Your Account</Text>

              {/* Social sign-up */}
              <View style={styles.socialSection}>
                {Platform.OS === 'ios' && (
                  <TouchableOpacity onPress={handleApple} disabled={appleLoading} activeOpacity={0.85} style={styles.appleBtn}>
                    {appleLoading ? <ActivityIndicator color={Colors.white} size="small" /> : (
                      <>
                        <Ionicons name="logo-apple" size={19} color={Colors.white} />
                        <Text style={styles.appleBtnText}>Sign up with Apple</Text>
                      </>
                    )}
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={handleGoogle} disabled={!googleRequest} activeOpacity={0.85} style={styles.googleBtn}>
                  <View style={styles.googleIconBox}><Text style={styles.googleG}>G</Text></View>
                  <Text style={styles.googleBtnText}>Sign up with Google</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or fill in your details</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Input label="First Name" value={form.firstName} onChangeText={(v) => update('firstName', v)} error={errors.firstName}
                    leftIcon={<Ionicons name="person-outline" size={18} color={Colors.textSecondary} />} />
                </View>
                <View style={{ flex: 1 }}>
                  <Input label="Last Name" value={form.lastName} onChangeText={(v) => update('lastName', v)} error={errors.lastName} />
                </View>
              </View>
              <Input label="Email Address" value={form.email} onChangeText={(v) => update('email', v)} keyboardType="email-address"
                autoCapitalize="none" error={errors.email}
                leftIcon={<Ionicons name="mail-outline" size={18} color={Colors.textSecondary} />} />
              <Input label="Phone Number" value={form.phone} onChangeText={(v) => update('phone', v)} keyboardType="phone-pad" error={errors.phone}
                leftIcon={<Ionicons name="call-outline" size={18} color={Colors.textSecondary} />}
                hint="+965 XXXX XXXX" />
              <Input label="Password" value={form.password} onChangeText={(v) => update('password', v)} isPassword error={errors.password}
                leftIcon={<Ionicons name="lock-closed-outline" size={18} color={Colors.textSecondary} />} />
              <Input label="Confirm Password" value={form.confirmPassword} onChangeText={(v) => update('confirmPassword', v)} isPassword
                error={errors.confirmPassword} leftIcon={<Ionicons name="lock-closed-outline" size={18} color={Colors.textSecondary} />} />
              <Button title="Next" onPress={handleNext} icon={<Ionicons name="arrow-forward" size={18} color={Colors.white} />} iconPosition="right" />
            </View>
          )}

          {step === 1 && (
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>I am a...</Text>
              <Text style={styles.sectionSubtitle}>Select your role to personalize your experience</Text>
              <View style={styles.roleRow}>
                <TouchableOpacity
                  onPress={() => setRole('patient')}
                  activeOpacity={0.85}
                  style={[styles.roleCard, role === 'patient' && styles.roleCardActive]}
                >
                  <View style={[styles.roleIcon, role === 'patient' && { backgroundColor: Colors.primaryLight }]}>
                    <Ionicons name="person" size={32} color={role === 'patient' ? Colors.primary : Colors.textSecondary} />
                  </View>
                  <Text style={[styles.roleTitle, role === 'patient' && { color: Colors.primary }]}>Patient</Text>
                  <Text style={styles.roleDesc}>Book appointments and manage your health</Text>
                  {role === 'patient' && (
                    <View style={styles.roleCheck}>
                      <Ionicons name="checkmark-circle" size={22} color={Colors.primary} />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setRole('doctor')}
                  activeOpacity={0.85}
                  style={[styles.roleCard, role === 'doctor' && styles.roleCardActive]}
                >
                  <View style={[styles.roleIcon, role === 'doctor' && { backgroundColor: Colors.secondaryLight }]}>
                    <Ionicons name="medical" size={32} color={role === 'doctor' ? Colors.secondary : Colors.textSecondary} />
                  </View>
                  <Text style={[styles.roleTitle, role === 'doctor' && { color: Colors.secondary }]}>Doctor</Text>
                  <Text style={styles.roleDesc}>Manage patients and appointments</Text>
                  {role === 'doctor' && (
                    <View style={styles.roleCheck}>
                      <Ionicons name="checkmark-circle" size={22} color={Colors.secondary} />
                    </View>
                  )}
                </TouchableOpacity>
              </View>

              <Button title="Next" onPress={handleNext}
                icon={<Ionicons name="arrow-forward" size={18} color={Colors.white} />} iconPosition="right" />
            </View>
          )}

          {step === 2 && (
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{role === 'patient' ? 'Health Details' : 'Professional Details'}</Text>

              {role === 'patient' ? (
                <>
                  <Input label="Date of Birth" value={form.dateOfBirth} onChangeText={(v) => update('dateOfBirth', v)}
                    placeholder="YYYY-MM-DD"
                    leftIcon={<Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />} />
                  <Text style={styles.fieldLabel}>Gender</Text>
                  <View style={styles.chipRow}>
                    {genders.map((g) => (
                      <TouchableOpacity key={g} onPress={() => update('gender', g)}
                        style={[styles.chip, form.gender === g && styles.chipActive]}>
                        <Text style={[styles.chipText, form.gender === g && styles.chipTextActive]}>{g}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <Text style={styles.fieldLabel}>Blood Type</Text>
                  <View style={styles.chipRow}>
                    {bloodTypes.map((bt) => (
                      <TouchableOpacity key={bt} onPress={() => update('bloodType', bt)}
                        style={[styles.chip, form.bloodType === bt && styles.chipActive]}>
                        <Text style={[styles.chipText, form.bloodType === bt && styles.chipTextActive]}>{bt}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              ) : (
                <>
                  <Text style={styles.fieldLabel}>Specialization</Text>
                  <View style={styles.chipRow}>
                    {specializations.map((s) => (
                      <TouchableOpacity key={s} onPress={() => update('specialization', s)}
                        style={[styles.chip, form.specialization === s && styles.chipActive]}>
                        <Text style={[styles.chipText, form.specialization === s && styles.chipTextActive]}>{s}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <Input label="License Number" value={form.licenseNumber} onChangeText={(v) => update('licenseNumber', v)}
                    leftIcon={<Ionicons name="card-outline" size={18} color={Colors.textSecondary} />} />
                  <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                      <Input label="Years of Experience" value={form.experience} onChangeText={(v) => update('experience', v)} keyboardType="numeric" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Input label="Fee (KWD)" value={form.fee} onChangeText={(v) => update('fee', v)} keyboardType="numeric"
                        leftIcon={<Ionicons name="cash-outline" size={18} color={Colors.textSecondary} />} />
                    </View>
                  </View>
                </>
              )}

              {/* Terms */}
              <TouchableOpacity onPress={() => setAgreed(!agreed)} style={styles.termsRow} activeOpacity={0.7}>
                <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
                  {agreed && <Ionicons name="checkmark" size={14} color={Colors.white} />}
                </View>
                <Text style={styles.termsText}>
                  I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>
              {errors.agreed && <Text style={styles.errorText}>{errors.agreed}</Text>}

              <Button title="Create Account" onPress={handleSubmit} loading={isLoading} style={{ marginTop: Spacing.md }} />
            </View>
          )}

          <View style={styles.loginRow}>
            <Text style={styles.loginPrompt}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingBottom: 28,
    paddingHorizontal: Spacing.xl,
    position: 'relative',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.base,
  },
  headerTitle: { ...Typography.h3, color: Colors.white },
  headerSubtitle: { ...Typography.body, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  progressBar: {
    flexDirection: 'row',
    gap: 6,
    marginTop: Spacing.base,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  content: { padding: Spacing.xl },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    ...Shadows.large,
  },
  sectionTitle: { ...Typography.h4, color: Colors.textPrimary, marginBottom: Spacing.md },
  socialSection: { gap: Spacing.md, marginBottom: Spacing.base },
  appleBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, height: 50, borderRadius: BorderRadius.lg, backgroundColor: '#000000',
    ...Shadows.small,
  },
  appleBtnText: { ...Typography.button, color: Colors.white },
  googleBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, height: 50, borderRadius: BorderRadius.lg, backgroundColor: Colors.white,
    borderWidth: 1.5, borderColor: Colors.border, ...Shadows.small,
  },
  googleIconBox: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: '#4285F4',
    alignItems: 'center', justifyContent: 'center',
  },
  googleG: { fontSize: 13, fontWeight: '700', color: Colors.white },
  googleBtnText: { ...Typography.button, color: Colors.textPrimary },
  dividerRow: {
    flexDirection: 'row', alignItems: 'center',
    marginVertical: Spacing.md, gap: Spacing.md,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { ...Typography.bodySmall, color: Colors.textSecondary },
  sectionSubtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: Spacing.lg },
  row: { flexDirection: 'row', gap: Spacing.sm },
  roleRow: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  roleCard: {
    flex: 1,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    position: 'relative',
    gap: 8,
  },
  roleCardActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  roleIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTitle: { ...Typography.h5, color: Colors.textPrimary, textAlign: 'center' },
  roleDesc: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'center', lineHeight: 16 },
  roleCheck: { position: 'absolute', top: 8, right: 8 },
  fieldLabel: { ...Typography.label, color: Colors.textSecondary, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.md },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.circle,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  chipActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  chipText: { ...Typography.bodySmall, color: Colors.textSecondary, fontWeight: '500' },
  chipTextActive: { color: Colors.primaryDark },
  termsRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, marginBottom: Spacing.sm },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  termsText: { ...Typography.body, color: Colors.textSecondary, flex: 1, lineHeight: 20 },
  termsLink: { color: Colors.primary, fontWeight: '600' },
  errorText: { ...Typography.bodySmall, color: Colors.error, marginBottom: Spacing.sm },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xl },
  loginPrompt: { ...Typography.body, color: Colors.textSecondary },
  loginLink: { ...Typography.body, color: Colors.primary, fontWeight: '600' },
});
