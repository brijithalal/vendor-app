import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { colors, radius, spacing, typography } from '@/constants/theme';

interface ProductImageProps {
  uri: string;
  productName: string;
}

/** Large product photo, always shown whole and in its original proportions. */
export function ProductImage({ uri, productName }: ProductImageProps) {
  const { width, height } = useWindowDimensions();
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');

  const isUnavailable = !uri || status === 'failed';
  // Square on most phones, but never so tall that it pushes the details off a short screen.
  const containerHeight = Math.min(width - spacing.xl * 2, height * 0.5);

  return (
    <View style={[styles.container, { height: containerHeight }]}>
      {isUnavailable ? (
        <>
          <Ionicons name="image-outline" size={48} color={colors.inactive} />
          <Text style={styles.unavailableText}>Image unavailable</Text>
        </>
      ) : (
        <>
          <Image
            source={{ uri }}
            accessibilityLabel={`Photo of ${productName}`}
            resizeMode="contain"
            resizeMethod="resize"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('failed')}
            style={styles.image}
          />
          {status === 'loading' && (
            <ActivityIndicator color={colors.accentText} style={StyleSheet.absoluteFill} />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  unavailableText: {
    ...typography.body,
    marginTop: spacing.sm,
    color: colors.textSecondary,
  },
});
