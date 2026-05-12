// Analytics wrapper — logs to console now, replace body with Firebase calls later:
// import analytics from '@react-native-firebase/analytics';

type EventParams = Record<string, string | number | boolean>;

async function track(name: string, params?: EventParams) {
  if (__DEV__) {
    console.log(`[Analytics] ${name}`, params ?? '');
    return;
  }
  // Production: await analytics().logEvent(name, params);
}

export const analytics = {
  screen: (screenName: string, screenClass?: string) =>
    track('screen_view', { screen_name: screenName, screen_class: screenClass ?? screenName }),

  tap: (element: string, context?: string) =>
    track('button_tap', { element, context: context ?? '' }),

  bookingStarted: (doctorId: string, specialization: string) =>
    track('booking_started', { doctor_id: doctorId, specialization }),

  bookingCompleted: (doctorId: string, fee: number, type: string) =>
    track('booking_completed', { doctor_id: doctorId, fee, type }),

  bookingCancelled: (appointmentId: string, reason?: string) =>
    track('booking_cancelled', { appointment_id: appointmentId, reason: reason ?? 'unknown' }),

  upgradeViewed: (source: string) =>
    track('upgrade_viewed', { source }),

  upgradeCompleted: (planId: string, priceKWD: number) =>
    track('upgrade_completed', { plan_id: planId, price_kwd: priceKWD }),

  featureGated: (feature: string) =>
    track('feature_gated', { feature }),

  searchDoctor: (query: string, filter: string) =>
    track('search_doctor', { query, filter }),

  login: (method: string) =>
    track('login', { method }),

  register: (role: string) =>
    track('sign_up', { role }),

  emergencyTapped: () =>
    track('emergency_sos_tapped'),
};
