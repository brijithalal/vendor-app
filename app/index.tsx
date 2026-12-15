import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/EmptyState';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProducts } from '@/context/ProductContext';
import type { Product } from '@/types/product';
import { searchProducts } from '@/utils/searchProducts';

export default function MyProductsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { products } = useProducts();
  const listRef = useRef<FlatList<Product>>(null);

  const [query, setQuery] = useState('');
  const visibleProducts = useMemo(() => searchProducts(products, query), [products, query]);

  const newestProductId = products[0]?.id;

  // A newly added product goes first, so scroll up to reveal it. New search results also start at the top.
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [newestProductId, query]);

  const openProduct = useCallback(
    (id: string) => router.push({ pathname: '/product/[id]', params: { id } }),
    [router],
  );

  const openAddProduct = () => {
    // Otherwise the search could hide the new product.
    setQuery('');
    router.push('/add-product');
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.heading} accessibilityRole="header">
            My Products
          </Text>
          <Text style={styles.subtitle}>Manage your product inventory</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add product"
          hitSlop={8}
          onPress={openAddProduct}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
        >
          <Ionicons name="add" size={28} color={colors.background} />
        </Pressable>
      </View>

      {products.length > 0 && <SearchBar value={query} onChangeText={setQuery} />}

      <FlatList
        ref={listRef}
        data={visibleProducts}
        keyExtractor={(product) => product.id}
        renderItem={({ item }) => <ProductCard product={item} onPress={openProduct} />}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={
          products.length === 0 ? (
            <EmptyState />
          ) : (
            <EmptyState
              icon="search-outline"
              title="No matching products"
              description="Try a different name or keyword."
            />
          )
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function ItemSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
  },
  heading: {
    ...typography.heading,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    marginTop: 2,
    color: colors.textSecondary,
  },
  addButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.md,
  },
  addButtonPressed: {
    opacity: 0.8,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
  },
  separator: {
    height: spacing.md,
  },
});
