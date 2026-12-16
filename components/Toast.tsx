import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing, typography } from '@/constants/theme';

const VISIBLE_MS = 2000;
const FADE_MS = 200;
/** Keeps the toast above the buttons at the bottom of a screen. */
const FOOTER_SPACE = 96;

interface ToastProps {
  message: string;
  /** Called once the toast has faded out. */
  onHidden: () => void;
}

export function Toast({ message, onHidden }: ToastProps) {
  const insets = useSafeAreaInsets();
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(message);

    const fade = (toValue: number) =>
      Animated.timing(opacity, { toValue, duration: FADE_MS, useNativeDriver: true });
    const animation = Animated.sequence([fade(1), Animated.delay(VISIBLE_MS), fade(0)]);

    animation.start(({ finished }) => {
      if (finished) onHidden();
    });
    return () => animation.stop();
  }, [message, onHidden, opacity]);

  return (
    <View style={[styles.container, { bottom: insets.bottom + FOOTER_SPACE }]}>
      <Animated.View style={[styles.toast, { opacity }]}>
        <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
        <Text style={styles.message}>{message}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
    // Taps go through to the screen behind.
    pointerEvents: 'none',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.textPrimary,
    borderRadius: radius.pill,
  },
  message: {
    ...typography.body,
    flexShrink: 1,
    fontWeight: '600',
    color: colors.background,
  },
});
