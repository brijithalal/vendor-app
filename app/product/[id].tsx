import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ConfirmDialog } from '@/components/ConfirmDialog';
import { EmptyState } from '@/components/EmptyState';
import { ProductImage } from '@/components/ProductImage';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProducts } from '@/context/ProductContext';
import { useToast } from '@/context/ToastContext';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/formatPrice';

export default function ProductDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // The URL can be opened from outside the app, so the ID may be missing or unknown.
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { getProductById, deleteProduct } = useProducts();
  const showToast = useToast();
  const [isConfirming, setIsConfirming] = useState(false);
  // Kept on screen while it is deleted, so "not found" doesn't flash before leaving.
  const [deleting, setDeleting] = useState<Product | null>(null);
  const product = deleting ?? (id ? getProductById(id) : undefined);

  const handleDelete = async (target: Product) => {
    setIsConfirming(false);
    setDeleting(target);

    try {
      await deleteProduct(target.id);
      router.dismissTo('/');
      showToast('Product deleted');
    } catch {
      setDeleting(null);
      Alert.alert("Couldn't delete product", 'Nothing was changed. Please try again.');
    }
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
          onPress={() => router.dismissTo('/')}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.heading} accessibilityRole="header">
          Product Details
        </Text>
      </View>

      {product ? (
        <>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <ProductDetails product={product} />
          </ScrollView>

          <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Delete product"
              accessibilityState={{ disabled: !!deleting, busy: !!deleting }}
              disabled={!!deleting}
              onPress={() => setIsConfirming(true)}
              style={({ pressed }) => [
                styles.action,
                styles.deleteButton,
                pressed && styles.actionDimmed,
              ]}
            >
              {deleting ? (
                <ActivityIndicator color={colors.error} />
              ) : (
                <>
                  <Ionicons name="trash-outline" size={20} color={colors.error} />
                  <Text style={[styles.actionText, styles.deleteText]}>Delete</Text>
                </>
              )}
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit product"
              accessibilityState={{ disabled: !!deleting }}
              disabled={!!deleting}
              onPress={() =>
                router.push({ pathname: '/edit-product/[id]', params: { id: product.id } })
              }
              style={({ pressed }) => [
                styles.action,
                styles.editButton,
                (pressed || !!deleting) && styles.actionDimmed,
              ]}
            >
              <Ionicons name="create-outline" size={20} color={colors.onAccent} />
              <Text style={[styles.actionText, styles.editText]}>Edit</Text>
            </Pressable>
          </View>

          <ConfirmDialog
            visible={isConfirming}
            title="Delete product?"
            message={`"${product.name}" will be permanently deleted.`}
            confirmLabel="Delete"
            onConfirm={() => handleDelete(product)}
            onCancel={() => setIsConfirming(false)}
          />
        </>
      ) : (
        <EmptyState
          icon="alert-circle-outline"
          title="Product not found"
          description={
            id
              ? 'This product may have been removed, or the link is incorrect.'
              : 'No product was selected. Go back and choose one from your list.'
          }
        />
      )}
    </View>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const isActive = product.status === 'active';

  return (
    <>
      {/* The key resets the loading state if the photo changes. */}
      <ProductImage key={product.image} uri={product.image} productName={product.name} />

      <View style={styles.summary}>
        <View style={[styles.badge, isActive ? styles.badgeActive : styles.badgeInactive]}>
          <Text style={[styles.badgeText, isActive ? styles.textActive : styles.textInactive]}>
            {isActive ? 'Active' : 'Inactive'}
          </Text>
        </View>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.description}>
          {product.description || 'No description available.'}
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  backButtonPressed: {
    backgroundColor: colors.surface,
  },
  heading: {
    ...typography.heading,
    flex: 1,
    fontSize: 24,
    color: colors.textPrimary,
  },
  content: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  action: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 54,
    borderRadius: radius.md,
  },
  actionDimmed: {
    opacity: 0.7,
  },
  deleteButton: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.error,
  },
  editButton: {
    backgroundColor: colors.accent,
  },
  actionText: {
    ...typography.cardTitle,
  },
  deleteText: {
    color: colors.error,
  },
  editText: {
    color: colors.onAccent,
  },
  summary: {
    alignItems: 'flex-start',
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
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
    color: colors.textSecondary,
  },
  name: {
    ...typography.heading,
    fontSize: 24,
    marginTop: spacing.md,
    color: colors.textPrimary,
  },
  price: {
    ...typography.heading,
    fontSize: 22,
    marginTop: spacing.xs,
    color: colors.accentText,
  },
  card: {
    padding: spacing.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  label: {
    ...typography.label,
    marginBottom: spacing.xs,
    color: colors.textSecondary,
  },
  description: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 23,
    color: colors.textPrimary,
  },
});
