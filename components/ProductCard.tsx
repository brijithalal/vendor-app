import { Ionicons } from '@react-native-vector-icons/ionicons';
import { memo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/constants/theme';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';

interface ProductCardProps {
  product: Product;
  onPress: (id: string) => void;
}

function ProductCardComponent({ product, onPress }: ProductCardProps) {
  // Remembers which photo failed, so a replacement photo is still tried.
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const isActive = product.status === 'active';
  const statusLabel = isActive ? 'Active' : 'Inactive';
  const price = formatPrice(product.price);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${price}, ${statusLabel}`}
      onPress={() => onPress(product.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.thumbnail}>
        {failedImage === product.image ? (
          <Ionicons name="image-outline" size={26} color={colors.inactive} />
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            onError={() => setFailedImage(product.image)}
          />
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>{price}</Text>
        <View style={[styles.badge, isActive ? styles.badgeActive : styles.badgeInactive]}>
          <Text style={[styles.badgeText, isActive ? styles.textActive : styles.textInactive]}>
            {statusLabel}
          </Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={colors.inactive} />
    </Pressable>
  );
}

export const ProductCard = memo(ProductCardComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  cardPressed: {
    backgroundColor: colors.surface,
  },
  thumbnail: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    alignItems: 'flex-start',
  },
  name: {
    ...typography.cardTitle,
    color: colors.textPrimary,
  },
  price: {
    ...typography.body,
    marginTop: 2,
    color: colors.textSecondary,
  },
  badge: {
    marginTop: spacing.sm,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    borderRadius: radius.pill,
  },
  badgeActive: {
    backgroundColor: colors.accentMuted,
    borderColor: colors.accentMuted,
  },
  badgeInactive: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  badgeText: {
    ...typography.label,
  },
  textActive: {
    color: colors.accentText,
  },
  textInactive: {
    color: colors.inactive,
  },
});
