import { Image, StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

interface SplashViewProps {
  /** Called once the logo is visible, or has failed to load. */
  onReady: () => void;
}

/**
 * Looks the same as the native splash screen set up in app.json and takes over from it.
 * Unlike the native one, it also appears in Expo Go.
 */
export function SplashView({ onReady }: SplashViewProps) {
  return (
    <View style={styles.screen} accessible accessibilityLabel="Loading products">
      <Image
        source={require('@/assets/splash-icon.png')}
        fadeDuration={0}
        onLoadEnd={onReady}
        style={styles.logo}
      />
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
  // Same size as imageWidth in app.json, so the logo doesn't jump.
  logo: {
    width: 200,
    height: 200,
  },
});
