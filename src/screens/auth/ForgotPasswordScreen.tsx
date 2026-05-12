import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ForgotPassword'>;
}

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!email.trim()) { setError('Email is required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email address'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Forgot Password</Text>
        <Text style={styles.headerSubtitle}>
          {sent ? 'Check your email' : "We'll send you a reset link"}
        </Text>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.body}>
        <View style={styles.card}>
          {sent ? (
            <View style={styles.successState}>
              <View style={styles.successIcon}>
                <Ionicons name="mail" size={48} color={Colors.primary} />
              </View>
              <Text style={styles.successTitle}>Email Sent!</Text>
              <Text style={styles.successDesc}>
                We've sent a password reset link to{'\n'}
                <Text style={styles.emailHighlight}>{email}</Text>
                {'\n\n'}Please check your inbox and follow the instructions.
              </Text>
              <Button title="Back to Sign In" onPress={() => navigation.navigate('Login')} style={{ marginTop: Spacing.lg }} />
              <TouchableOpacity onPress={() => setSent(false)} style={styles.resendBtn}>
                <Text style={styles.resendText}>Didn't receive it? Send again</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <View style={styles.illustration}>
                <View style={styles.lockIconBg}>
                  <Ionicons name="lock-open-outline" size={40} color={Colors.primary} />
                </View>
              </View>
              <Text style={styles.instructions}>
                Enter your registered email address and we'll send you a link to reset your password.
              </Text>
              <Input
                label="Email Address"
                value={email}
                onChangeText={(v) => { setEmail(v); setError(''); }}
                keyboardType="email-address"
                autoCapitalize="none"
                error={error}
                leftIcon={<Ionicons name="mail-outline" size={20} color={Colors.textSecondary} />}
              />
              <Button title="Send Reset Link" onPress={handleSend} loading={loading} />
              <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backToLogin}>
                <Ionicons name="arrow-back" size={15} color={Colors.primary} />
                <Text style={styles.backToLoginText}>Back to Sign In</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingBottom: 28,
    paddingHorizontal: Spacing.xl,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.base,
  },
  headerTitle: { ...Typography.h3, color: Colors.white },
  headerSubtitle: { ...Typography.body, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  body: { flex: 1, padding: Spacing.xl },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    ...Shadows.large,
  },
  illustration: { alignItems: 'center', marginBottom: Spacing.lg },
  lockIconBg: {
    width: 88, height: 88, borderRadius: 28,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  instructions: {
    ...Typography.bodyLarge,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },
  backToLogin: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, marginTop: Spacing.base,
  },
  backToLoginText: { ...Typography.label, color: Colors.primary },
  successState: { alignItems: 'center' },
  successIcon: {
    width: 96, height: 96, borderRadius: 32,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  successTitle: { ...Typography.h3, color: Colors.textPrimary, marginBottom: Spacing.md },
  successDesc: {
    ...Typography.bodyLarge, color: Colors.textSecondary,
    textAlign: 'center', lineHeight: 26,
  },
  emailHighlight: { color: Colors.primary, fontWeight: '600' },
  resendBtn: { marginTop: Spacing.base },
  resendText: { ...Typography.label, color: Colors.primary },
});
