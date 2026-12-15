import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { colors } from '@/constants/theme';

export default function AddProductScreen() {
  return (
    <View style={styles.container}>
      <EmptyState
        icon="add"
        title="Add Product"
        description="The product form will be added in the next phase."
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
