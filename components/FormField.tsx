import { useState, type Ref } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
  type ViewProps,
} from 'react-native';

import { colors, radius, spacing, typography } from '@/constants/theme';

interface FormFieldProps extends Omit<TextInputProps, 'style' | 'onFocus' | 'onBlur'> {
  label: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
  onFocus?: () => void;
  /** Layout of the whole field, including its label. */
  onContainerLayout?: ViewProps['onLayout'];
}

export function FormField({
  label,
  error,
  multiline,
  ref,
  onFocus,
  onContainerLayout,
  ...inputProps
}: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View onLayout={onContainerLayout}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        ref={ref}
        multiline={multiline}
        accessibilityLabel={label}
        accessibilityHint={error}
        placeholderTextColor={colors.inactive}
        selectionColor={colors.accent}
        cursorColor={colors.accentText}
        keyboardAppearance="light"
        onFocus={() => {
          setIsFocused(true);
          onFocus?.();
        }}
        onBlur={() => setIsFocused(false)}
        style={[
          styles.input,
          multiline && styles.multiline,
          isFocused && styles.focused,
          !!error && styles.invalid,
        ]}
      />
      {!!error && <FieldError message={error} />}
    </View>
  );
}

export function FieldError({ message }: { message: string }) {
  return (
    <Text style={styles.error} accessibilityLiveRegion="polite">
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  input: {
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontSize: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  multiline: {
    height: 116,
    textAlignVertical: 'top',
  },
  focused: {
    borderColor: colors.accentText,
  },
  invalid: {
    borderColor: colors.error,
  },
  error: {
    ...typography.label,
    marginTop: spacing.sm,
    color: colors.error,
  },
});
