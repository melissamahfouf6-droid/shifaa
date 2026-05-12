import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';

const savedCards = [
  { id: 'c1', type: 'visa', last4: '4242', expiry: '12/26', holder: 'Sarah Johnson', isDefault: true },
  { id: 'c2', type: 'mastercard', last4: '5555', expiry: '08/25', holder: 'Sarah Johnson', isDefault: false },
];

const cardColors: Record<string, [string, string]> = {
  visa: ['#1A1F71', '#2B3199'],
  mastercard: ['#EB001B', '#F79E1B'],
  knet: ['#00A651', '#007A3D'],
};

const cardIcons: Record<string, string> = {
  visa: 'VISA',
  mastercard: 'MC',
  knet: 'KNET',
};

export const PaymentMethodsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [cards, setCards] = useState(savedCards);

  const setDefault = (id: string) => {
    setCards(c => c.map(card => ({ ...card, isDefault: card.id === id })));
  };

  const removeCard = (id: string) => {
    Alert.alert('Remove Card', 'Are you sure you want to remove this card?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setCards(c => c.filter(card => card.id !== id)) },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>

        {/* Saved Cards */}
        <Text style={styles.sectionLabel}>Saved Cards</Text>
        {cards.map(card => (
          <View key={card.id} style={styles.cardWrapper}>
            <LinearGradient
              colors={cardColors[card.type] || ['#334155', '#1E293B']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.creditCard}
            >
              <View style={styles.cardTop}>
                <View style={styles.chipIcon}>
                  <View style={styles.chipLine} />
                  <View style={styles.chipLine} />
                </View>
                <Text style={styles.cardBrand}>{cardIcons[card.type]}</Text>
              </View>
              <Text style={styles.cardNumber}>•••• •••• •••• {card.last4}</Text>
              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.cardHolderLabel}>CARD HOLDER</Text>
                  <Text style={styles.cardHolder}>{card.holder}</Text>
                </View>
                <View>
                  <Text style={styles.cardHolderLabel}>EXPIRES</Text>
                  <Text style={styles.cardHolder}>{card.expiry}</Text>
                </View>
              </View>
              {card.isDefault && (
                <View style={styles.defaultBadge}>
                  <Text style={styles.defaultBadgeText}>Default</Text>
                </View>
              )}
            </LinearGradient>

            <View style={styles.cardActions}>
              {!card.isDefault && (
                <TouchableOpacity onPress={() => setDefault(card.id)} style={styles.cardAction}>
                  <Ionicons name="checkmark-circle-outline" size={18} color={Colors.primary} />
                  <Text style={styles.cardActionText}>Set Default</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={() => removeCard(card.id)} style={[styles.cardAction, styles.cardActionRemove]}>
                <Ionicons name="trash-outline" size={18} color={Colors.error} />
                <Text style={[styles.cardActionText, { color: Colors.error }]}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Add New Card */}
        <TouchableOpacity
          style={styles.addCardBtn}
          activeOpacity={0.8}
          onPress={() => Alert.alert('Add Card', 'Card entry form would open here in production.')}
        >
          <View style={styles.addCardIcon}>
            <Ionicons name="add" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.addCardText}>Add New Card</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
        </TouchableOpacity>

        {/* Other payment methods */}
        <Text style={[styles.sectionLabel, { marginTop: Spacing.xl }]}>Other Methods</Text>
        {[
          { icon: 'logo-apple', label: 'Apple Pay', desc: 'Pay with Touch ID or Face ID', color: '#000' },
          { icon: 'logo-google', label: 'Google Pay', desc: 'Pay with your Google account', color: '#4285F4' },
          { icon: 'shield-checkmark', label: 'Health Insurance', desc: 'Link your insurance card', color: Colors.secondary },
        ].map(method => (
          <TouchableOpacity key={method.label} style={styles.methodCard} activeOpacity={0.8}>
            <View style={[styles.methodIcon, { backgroundColor: method.color + '18' }]}>
              <Ionicons name={method.icon as any} size={22} color={method.color} />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodLabel}>{method.label}</Text>
              <Text style={styles.methodDesc}>{method.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}

        {/* Security notice */}
        <View style={styles.securityNote}>
          <Ionicons name="lock-closed" size={16} color={Colors.secondary} />
          <Text style={styles.securityText}>
            All payment data is encrypted and secured by 256-bit SSL technology. We never store your full card number.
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
  content: { padding: Spacing.xl, gap: Spacing.md },
  sectionLabel: { ...Typography.label, color: Colors.textSecondary },
  cardWrapper: { gap: Spacing.sm },
  creditCard: {
    borderRadius: BorderRadius.lg, padding: Spacing.lg,
    height: 180, justifyContent: 'space-between', overflow: 'hidden',
    ...Shadows.large,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chipIcon: {
    width: 36, height: 28, borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.3)', padding: 4, gap: 3, justifyContent: 'center',
  },
  chipLine: { height: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 2 },
  cardBrand: { fontSize: 18, fontWeight: '800', color: Colors.white, letterSpacing: 1 },
  cardNumber: { fontSize: 18, fontWeight: '600', color: Colors.white, letterSpacing: 3, marginVertical: 4 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  cardHolderLabel: { fontSize: 9, color: 'rgba(255,255,255,0.6)', fontWeight: '600', letterSpacing: 1 },
  cardHolder: { ...Typography.label, color: Colors.white, marginTop: 2 },
  defaultBadge: {
    position: 'absolute', top: Spacing.md, right: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: BorderRadius.circle,
  },
  defaultBadgeText: { fontSize: 10, color: Colors.white, fontWeight: '700' },
  cardActions: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: 4 },
  cardAction: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 5, paddingVertical: 8, borderRadius: BorderRadius.lg,
    borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.white,
  },
  cardActionRemove: { borderColor: Colors.errorLight, backgroundColor: Colors.errorLight },
  cardActionText: { ...Typography.bodySmall, color: Colors.textSecondary, fontWeight: '600' },
  addCardBtn: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
    borderWidth: 1.5, borderColor: Colors.border, borderStyle: 'dashed',
  },
  addCardIcon: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center',
  },
  addCardText: { ...Typography.label, color: Colors.primary, flex: 1 },
  methodCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  methodIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  methodInfo: { flex: 1 },
  methodLabel: { ...Typography.label, color: Colors.textPrimary },
  methodDesc: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  securityNote: {
    flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start',
    backgroundColor: Colors.secondaryLight, borderRadius: BorderRadius.md, padding: Spacing.md,
  },
  securityText: { ...Typography.bodySmall, color: Colors.secondaryDark, flex: 1, lineHeight: 18 },
});
