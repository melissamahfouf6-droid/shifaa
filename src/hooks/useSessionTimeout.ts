import { useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { saveSecure, getSecure, KEYS } from '../utils/secureStorage';

const TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export function useSessionTimeout(onTimeout: () => void) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = useCallback(async () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    await saveSecure(KEYS.LAST_ACTIVITY, Date.now().toString());
    timerRef.current = setTimeout(onTimeout, TIMEOUT_MS);
  }, [onTimeout]);

  useEffect(() => {
    async function checkResume() {
      const lastActivity = await getSecure(KEYS.LAST_ACTIVITY);
      if (lastActivity && Date.now() - parseInt(lastActivity, 10) > TIMEOUT_MS) {
        onTimeout();
        return;
      }
      resetTimer();
    }

    checkResume();

    const sub = AppState.addEventListener('change', (state: AppStateStatus) => {
      if (state === 'active') checkResume();
      else if (timerRef.current) clearTimeout(timerRef.current);
    });

    return () => {
      sub.remove();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [onTimeout, resetTimer]);

  return { resetTimer };
}
