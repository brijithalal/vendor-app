import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export function SearchBar({ value, onChangeText }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color={colors.inactive} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        accessibilityLabel="Search products"
        placeholder="Search products"
        placeholderTextColor={colors.inactive}
        selectionColor={colors.accent}
        cursorColor={colors.accentText}
        keyboardAppearance="light"
        autoCorrect={false}
        returnKeyType="search"
        style={styles.input}
      />
      {value.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={12}
          onPress={() => onChangeText('')}
        >
          <Ionicons name="close-circle" size={20} color={colors.inactive} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
    fontSize: 15,
  },
});
