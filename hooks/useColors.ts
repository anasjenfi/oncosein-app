import { useContext } from 'react';

import { ThemeContext } from '@/context/ThemeContext';
import colors from '@/constants/colors';

/**
 * Returns the design tokens for the current color scheme.
 *
 * Reads `isDark` from ThemeContext, which resolves the user's manual
 * preference (`dark` | `light`) or falls back to the system setting
 * when the preference is `system` (the default on first launch).
 *
 * All 50+ screens calling useColors() automatically switch palettes
 * without any per-screen changes.
 */
export function useColors() {
  const { isDark } = useContext(ThemeContext);
  const palette = isDark
    ? colors.dark
    : colors.light;
  return { ...palette, radius: colors.radius };
}
