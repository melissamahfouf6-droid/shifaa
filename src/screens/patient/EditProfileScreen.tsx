import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Image, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { useAuthStore } from '../../store/authStore';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

const genders = ['Male', 'Female', 'Other'];
const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const EditProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { user, updateProfile } = useAuthStore();

  const [form, setForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    dateOfBirth: (user as any)?.dateOfBirth ?? '',
    gender: (user as any)?.gender ?? '',
    bloodType: (user as any)?.bloodType ?? '',
    allergies: ((user as any)?.allergies ?? []).join(', '),
    emergencyName: (user as any)?.emergencyContact?.name ?? '',
    emergencyPhone: (user as any)?.emergencyContact?.phone ?? '',
    emergencyRelation: (user as any)?.emergencyContact?.relation ?? '',
  });
  const [saving, setSaving] = useState(false);

  const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    updateProfile({
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
    });
    setSaving(false);
    Alert.alert('Saved', 'Your profile has been updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          {/* Avatar */}
          <View style={styles.avatarSection}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitials}>{user?.firstName?.[0]}{user?.lastName?.[0]}</Text>
              </View>
            )}
            <TouchableOpacity style={styles.changePhotoBtn}>
              <Ionicons name="camera" size={14} color={Colors.white} />
            </TouchableOpacity>
            <Text style={styles.changePhotoLabel}>Change Photo</Text>
          </View>

          {/* Basic Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Basic Information</Text>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Input label="First Name" value={form.firstName} onChangeText={v => update('firstName', v)}
                  leftIcon={<Ionicons name="person-outline" size={18} color={Colors.textSecondary} />} />
              </View>
              <View style={{ flex: 1 }}>
                <Input label="Last Name" value={form.lastName} onChangeText={v => update('lastName', v)} />
              </View>
            </View>
            <Input label="Email Address" value={form.email} onChangeText={v => update('email', v)}
              keyboardType="email-address" autoCapitalize="none"
              leftIcon={<Ionicons name="mail-outline" size={18} color={Colors.textSecondary} />} />
            <Input label="Phone Number" value={form.phone} onChangeText={v => update('phone', v)}
              keyboardType="phone-pad"
              leftIcon={<Ionicons name="call-outline" size={18} color={Colors.textSecondary} />} />
            <Input label="Date of Birth" value={form.dateOfBirth} onChangeText={v => update('dateOfBirth', v)}
              placeholder="YYYY-MM-DD"
              leftIcon={<Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />} />
          </View>

          {/* Health Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Health Information</Text>

            <Text style={styles.fieldLabel}>Gender</Text>
            <View style={styles.chipRow}>
              {genders.map(g => (
                <TouchableOpacity key={g} onPress={() => update('gender', g.toLowerCase())}
                  style={[styles.chip, form.gender === g.toLowerCase() && styles.chipActive]}>
                  <Text style={[styles.chipText, form.gender === g.toLowerCase() && styles.chipTextActive]}>{g}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Blood Type</Text>
            <View style={styles.chipRow}>
              {bloodTypes.map(bt => (
                <TouchableOpacity key={bt} onPress={() => update('bloodType', bt)}
                  style={[styles.chip, form.bloodType === bt && styles.chipActive]}>
                  <Text style={[styles.chipText, form.bloodType === bt && styles.chipTextActive]}>{bt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Input label="Allergies (comma separated)" value={form.allergies} onChangeText={v => update('allergies', v)}
              leftIcon={<Ionicons name="warning-outline" size={18} color={Colors.textSecondary} />}
              hint="e.g. Penicillin, Pollen" />
          </View>

          {/* Emergency Contact */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Emergency Contact</Text>
            <Input label="Full Name" value={form.emergencyName} onChangeText={v => update('emergencyName', v)}
              leftIcon={<Ionicons name="person-outline" size={18} color={Colors.textSecondary} />} />
            <Input label="Phone Number" value={form.emergencyPhone} onChangeText={v => update('emergencyPhone', v)}
              keyboardType="phone-pad"
              leftIcon={<Ionicons name="call-outline" size={18} color={Colors.textSecondary} />} />
            <Input label="Relationship" value={form.emergencyRelation} onChangeText={v => update('emergencyRelation', v)}
              leftIcon={<Ionicons name="heart-outline" size={18} color={Colors.textSecondary} />}
              hint="e.g. Spouse, Parent, Sibling" />
          </View>

          <Button title="Save Changes" onPress={handleSave} loading={saving} style={{ marginBottom: Spacing.xxxl }} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  content: { padding: Spacing.xl, gap: Spacing.lg },
  avatarSection: { alignItems: 'center', paddingVertical: Spacing.md },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 3, borderColor: Colors.primary },
  avatarPlaceholder: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: Colors.primary,
  },
  avatarInitials: { fontSize: 32, fontWeight: '700', color: Colors.primary },
  changePhotoBtn: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginTop: -16, borderWidth: 2, borderColor: Colors.white,
  },
  changePhotoLabel: { ...Typography.bodySmall, color: Colors.primary, marginTop: 6, fontWeight: '600' },
  section: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  sectionTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: Spacing.md },
  row: { flexDirection: 'row', gap: Spacing.sm },
  fieldLabel: { ...Typography.label, color: Colors.textSecondary, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.md },
  chip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: BorderRadius.circle,
    borderWidth: 1.5, borderColor: Colors.border,
  },
  chipActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  chipText: { ...Typography.bodySmall, color: Colors.textSecondary, fontWeight: '500' },
  chipTextActive: { color: Colors.primaryDark },
});
