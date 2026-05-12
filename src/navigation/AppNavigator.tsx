import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { AR } from '../constants/arabic';
import { TAB_BAR_BASE_HEIGHT } from '../utils/layout';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';
import { Colors, Typography, Shadows } from '../constants/theme';
import { useSessionTimeout } from '../hooks/useSessionTimeout';

// Auth screens
import { SplashScreen } from '../screens/auth/SplashScreen';
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { ForgotPasswordScreen } from '../screens/auth/ForgotPasswordScreen';

// Patient screens
import { HomeScreen } from '../screens/patient/HomeScreen';
import { AppointmentsScreen } from '../screens/patient/AppointmentsScreen';
import { AppointmentDetailsScreen } from '../screens/patient/AppointmentDetailsScreen';
import { MessagesScreen } from '../screens/patient/MessagesScreen';
import { MedicalRecordsScreen } from '../screens/patient/MedicalRecordsScreen';
import { ProfileScreen } from '../screens/patient/ProfileScreen';
import { DoctorsListScreen } from '../screens/patient/DoctorsListScreen';
import { DoctorProfileScreen } from '../screens/patient/DoctorProfileScreen';
import { BookAppointmentScreen } from '../screens/patient/BookAppointmentScreen';
import { BookingSuccessScreen } from '../screens/patient/BookingSuccessScreen';
import { NotificationsScreen } from '../screens/patient/NotificationsScreen';
import { EditProfileScreen } from '../screens/patient/EditProfileScreen';
import { PaymentMethodsScreen } from '../screens/patient/PaymentMethodsScreen';
import { LanguageScreen } from '../screens/patient/LanguageScreen';
import { PrivacyScreen } from '../screens/patient/PrivacyScreen';
import { HelpScreen } from '../screens/patient/HelpScreen';
import { AboutScreen } from '../screens/patient/AboutScreen';
import { SymptomCheckerScreen } from '../screens/patient/SymptomCheckerScreen';
import { AIChatScreen } from '../screens/patient/AIChatScreen';
import { MedicationTrackerScreen } from '../screens/patient/MedicationTrackerScreen';
import { EmergencyScreen } from '../screens/patient/EmergencyScreen';
import { FamilyHealthScreen } from '../screens/patient/FamilyHealthScreen';
import { SubscriptionScreen } from '../screens/subscription/SubscriptionScreen';

const RootStack = createNativeStackNavigator();
const PatientStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const screenOptions = { headerShown: false, animation: 'fade' as const };

function PatientTabs() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = TAB_BAR_BASE_HEIGHT + insets.bottom;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: [styles.tabBar, { height: tabBarHeight, paddingBottom: insets.bottom + 4 }],
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<string, { outline: string; filled: string }> = {
            الرئيسية: { outline: 'home-outline', filled: 'home' },
            المواعيد: { outline: 'calendar-outline', filled: 'calendar' },
            الرسائل: { outline: 'chatbubbles-outline', filled: 'chatbubbles' },
            السجلات: { outline: 'folder-open-outline', filled: 'folder-open' },
            الملف: { outline: 'person-outline', filled: 'person' },
          };
          const iconSet = icons[route.name] || icons['الرئيسية'];
          return (
            <Ionicons
              name={(focused ? iconSet.filled : iconSet.outline) as any}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="الرئيسية" component={HomeScreen} />
      <Tab.Screen name="المواعيد" component={AppointmentsScreen} />
      <Tab.Screen name="الرسائل" component={MessagesScreen} />
      <Tab.Screen name="السجلات" component={MedicalRecordsScreen} />
      <Tab.Screen name="الملف" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function PatientNavigator() {
  const logout = useAuthStore((s) => s.logout);
  const handleTimeout = useCallback(() => { logout(); }, [logout]);
  useSessionTimeout(handleTimeout);

  return (
    <PatientStack.Navigator screenOptions={screenOptions}>
      <PatientStack.Screen name="PatientTabs" component={PatientTabs} />
      <PatientStack.Screen name="DoctorsList" component={DoctorsListScreen} />
      <PatientStack.Screen name="DoctorProfile" component={DoctorProfileScreen} />
      <PatientStack.Screen name="BookAppointment" component={BookAppointmentScreen} />
      <PatientStack.Screen name="BookingSuccess" component={BookingSuccessScreen} />
      <PatientStack.Screen name="AppointmentDetails" component={AppointmentDetailsScreen} />
      <PatientStack.Screen name="Notifications" component={NotificationsScreen} />
      <PatientStack.Screen name="EditProfile" component={EditProfileScreen} />
      <PatientStack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
      <PatientStack.Screen name="Language" component={LanguageScreen} />
      <PatientStack.Screen name="Privacy" component={PrivacyScreen} />
      <PatientStack.Screen name="Help" component={HelpScreen} />
      <PatientStack.Screen name="About" component={AboutScreen} />
      <PatientStack.Screen name="SymptomChecker" component={SymptomCheckerScreen} />
      <PatientStack.Screen name="AIChat" component={AIChatScreen} />
      <PatientStack.Screen name="MedicationTracker" component={MedicationTrackerScreen} />
      <PatientStack.Screen name="Emergency" component={EmergencyScreen} />
      <PatientStack.Screen name="FamilyHealth" component={FamilyHealthScreen} />
      <PatientStack.Screen name="Subscription" component={SubscriptionScreen} />
    </PatientStack.Navigator>
  );
}

export function AppNavigator() {
  const { isAuthenticated } = useAuthStore();

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={screenOptions}>
        {isAuthenticated ? (
          <RootStack.Screen name="PatientApp" component={PatientNavigator} />
        ) : (
          <>
            <RootStack.Screen name="Splash" component={SplashScreen} />
            <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
            <RootStack.Screen name="Login" component={LoginScreen} />
            <RootStack.Screen name="Register" component={RegisterScreen} />
            <RootStack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    paddingTop: 8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    ...Shadows.large,
  },
  tabLabel: {
    ...Typography.caption,
    fontWeight: '500',
    marginTop: 2,
  },
});
