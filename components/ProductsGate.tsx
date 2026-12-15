import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProducts } from '@/context/ProductContext';

/** Holds back every screen until the saved products are loaded, so none shows a false empty list. */
export function ProductsGate({ children }: { children: ReactNode }) {
  const { loadStatus, retryLoad } = useProducts();

  if (loadStatus === 'ready') return children;

  if (loadStatus === 'loading') {
    return (
      <View style={styles.screen}>
        <ActivityIndicator
          size="large"
          color={colors.accentText}
          accessibilityLabel="Loading products"
          style={styles.spinner}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.message}>
        <EmptyState
          icon="alert-circle-outline"
          title="Couldn't load your products"
          description="Your saved products haven't been changed. Please try again."
        />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={retryLoad}
        style={({ pressed }) => [styles.retry, pressed && styles.retryPressed]}
      >
        <Text style={styles.retryText}>Try again</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  spinner: {
    alignSelf: 'center',
  },
  message: {
    flexShrink: 1,
    flexDirection: 'row',
  },
  retry: {
    alignSelf: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.xxl,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
  },
  retryPressed: {
    opacity: 0.8,
  },
  retryText: {
    ...typography.cardTitle,
    color: colors.onAccent,
  },
});
