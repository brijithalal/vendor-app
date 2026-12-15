import { Ionicons } from '@react-native-vector-icons/ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/constants/theme';

export function SummaryCard({ total }: { total: number }) {
  return (
    <View style={styles.card} accessible accessibilityLabel={`Total products: ${total}`}>
      <View>
        <Text style={styles.label}>Total products</Text>
        <Text style={styles.total}>{total}</Text>
      </View>
      <View style={styles.icon}>
        <Ionicons name="cube-outline" size={26} color={colors.accent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  label: {
    ...typography.body,
    color: colors.textSecondary,
  },
  total: {
    marginTop: spacing.xs,
    color: colors.textPrimary,
    fontSize: 34,
    fontWeight: '700',
  },
  icon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentMuted,
    borderRadius: radius.md,
  },
});
