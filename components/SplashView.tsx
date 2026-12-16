import { Image, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/constants/theme';

/** Same as imageWidth in app.json, so the logo doesn't jump. */
const LOGO_SIZE = 200;

interface SplashViewProps {
  /** Called once the logo is visible, or has failed to load. */
  onReady: () => void;
}

/**
 * Takes over from the native splash screen set up in app.json, which can only show the logo,
 * and adds the app name and tagline below it.
 * Unlike the native one, it also appears in Expo Go.
 */
export function SplashView({ onReady }: SplashViewProps) {
  return (
    <View style={styles.screen} accessible accessibilityLabel="Vendor App. Loading products">
      <Image
        source={require('@/assets/splash-icon.png')}
        fadeDuration={0}
        onLoadEnd={onReady}
        style={styles.logo}
      />
      <View style={styles.text}>
        <Text style={styles.name}>Vendor App</Text>
        <Text style={styles.tagline}>Manage your products anytime</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
  },
  // Outside the layout, so the logo stays centered like the native one.
  text: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    marginTop: LOGO_SIZE / 2 + spacing.lg,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    gap: spacing.xs,
  },
  name: {
    ...typography.heading,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  tagline: {
    ...typography.cardTitle,
    fontWeight: '400',
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
