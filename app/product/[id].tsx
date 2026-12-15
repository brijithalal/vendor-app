import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { colors } from '@/constants/theme';
import { useProducts } from '@/context/ProductContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getProductById } = useProducts();
  const product = getProductById(id);

  return (
    <View style={styles.container}>
      <EmptyState
        title={product?.name ?? 'Product not found'}
        description={`Product ID: ${id}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
