import * as SecureStore from 'expo-secure-store';
import { logError } from './errorHandler';

const KEYS = {
  AUTH_TOKEN: 'shifaa_auth_token',
  REFRESH_TOKEN: 'shifaa_refresh_token',
  USER_DATA: 'shifaa_user_data',
  LOGIN_ATTEMPTS: 'shifaa_login_attempts',
  LOCKOUT_UNTIL: 'shifaa_lockout_until',
  LAST_ACTIVITY: 'shifaa_last_activity',
  BIOMETRICS_ENABLED: 'shifaa_biometrics_enabled',
} as const;

export { KEYS };

export async function saveSecure(key: string, value: string): Promise<boolean> {
  try {
    await SecureStore.setItemAsync(key, value);
    return true;
  } catch (err) {
    logError(err, 'secureStorage.save');
    return false;
  }
}

export async function getSecure(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (err) {
    logError(err, 'secureStorage.get');
    return null;
  }
}

export async function deleteSecure(key: string): Promise<boolean> {
  try {
    await SecureStore.deleteItemAsync(key);
    return true;
  } catch (err) {
    logError(err, 'secureStorage.delete');
    return false;
  }
}

export async function clearAllSecure(): Promise<void> {
  await Promise.allSettled(
    Object.values(KEYS).map(k => SecureStore.deleteItemAsync(k))
  );
}
