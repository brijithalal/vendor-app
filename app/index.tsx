import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/EmptyState';
import { ProductCard } from '@/components/ProductCard';
import { SearchField } from '@/components/SearchField';
import { SummaryCard } from '@/components/SummaryCard';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProducts } from '@/context/ProductContext';
import { useProductSearch } from '@/hooks/useProductSearch';
import type { Product } from '@/types/product';

export default function MyProductsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { products } = useProducts();
  const { query, setQuery, results } = useProductSearch(products);

  const listRef = useRef<FlatList<Product>>(null);

  const hasProducts = products.length > 0;
  const newestProductId = products[0]?.id;

  // A newly added product goes first, so clear any search and scroll up to reveal it.
  useEffect(() => {
    setQuery('');
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [newestProductId, setQuery]);

  const openProduct = useCallback(
    (id: string) => router.push({ pathname: '/product/[id]', params: { id } }),
    [router],
  );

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
          onPress={() => router.push('/add-product')}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
        >
          <Ionicons name="add" size={28} color={colors.background} />
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={results}
        keyExtractor={(product) => product.id}
        renderItem={({ item }) => <ProductCard product={item} onPress={openProduct} />}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <SummaryCard total={products.length} />
            {hasProducts && <SearchField value={query} onChangeText={setQuery} />}
          </View>
        }
        ListEmptyComponent={
          hasProducts ? (
            <EmptyState
              icon="search"
              title="No matching products"
              description="Try searching for a different product name."
            />
          ) : (
            <EmptyState />
          )
        }
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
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
  listHeader: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  separator: {
    height: spacing.md,
  },
});
