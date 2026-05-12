import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';

export const TAB_BAR_BASE_HEIGHT = 60;

export function useTopInset(extra = 8): number {
  const insets = useSafeAreaInsets();
  return insets.top + extra;
}

export function useBottomInset(extra = 0): number {
  const insets = useSafeAreaInsets();
  return insets.bottom + extra;
}

export function useTabBarHeight(): number {
  const insets = useSafeAreaInsets();
  return TAB_BAR_BASE_HEIGHT + insets.bottom;
}

// Returns paddingBottom to add to ScrollView contentContainerStyle
// when the screen lives inside the bottom-tab navigator (floating tab bar)
export function useTabScrollPadding(): number {
  const insets = useSafeAreaInsets();
  return TAB_BAR_BASE_HEIGHT + insets.bottom + 16;
}
