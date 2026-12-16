import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { SplashView } from '@/components/SplashView';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProducts } from '@/context/ProductContext';

/** The splash shows for at least this long, so it doesn't just flash by. */
const MIN_SPLASH_MS = 2000;

const hideNativeSplash = () => SplashScreen.hide();

/** Holds back every screen until the saved products are loaded, so none shows a false empty list. */
export function ProductsGate({ children }: { children: ReactNode }) {
  const { loadStatus, retryLoad } = useProducts();

  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, []);

  if (loadStatus === 'loading' || !minTimePassed) {
    return <SplashView onReady={hideNativeSplash} />;
  }

  if (loadStatus === 'ready') return children;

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
