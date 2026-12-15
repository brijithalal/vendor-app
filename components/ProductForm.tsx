import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FieldError, FormField } from '@/components/FormField';
import { ProductImageField } from '@/components/ProductImageField';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProductForm } from '@/hooks/useProductForm';
import { useRevealFocusedField } from '@/hooks/useRevealFocusedField';
import type { ProductDetails } from '@/types/product';
import { parsePrice, type ProductField, type ProductFormValues } from '@/utils/validateProduct';

// On Android the window may also resize for the keyboard. "padding" would then briefly
// shrink the form twice, collapsing it on small screens and dropping the input's focus.
const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : 'height';

interface ProductFormProps {
  title: string;
  subtitle: string;
  submitLabel: string;
  /** Leave out to start with an empty form. */
  initialValues?: ProductFormValues;
  onBack: () => void;
  /** Saves the product and leaves the screen. If it rejects, the form stays open with an error. */
  onSubmit: (details: ProductDetails) => Promise<void>;
}

/** The whole Add/Edit Product screen: header, fields and submit button. */
export function ProductForm({
  title,
  subtitle,
  submitLabel,
  initialValues,
  onBack,
  onSubmit,
}: ProductFormProps) {
  const insets = useSafeAreaInsets();
  const { values, errors, setValue, setError, validate } = useProductForm(initialValues);
  const { scrollRef, fieldProps, onScrollViewLayout } = useRevealFocusedField<ProductField>();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  // State updates on the next render; the ref also blocks a second tap before that.
  const hasSubmitted = useRef(false);

  const nameRef = useRef<TextInputInstance>(null);
  const priceRef = useRef<TextInputInstance>(null);
  const descriptionRef = useRef<TextInputInstance>(null);

  const handleImageChange = useCallback((uri: string) => setValue('image', uri), [setValue]);

  const handleImageError = () => {
    // The saved photo may only be unreachable, e.g. while offline, so keep it.
    if (values.image === initialValues?.image) return;

    setValue('image', '');
    setError('image', "This photo couldn't be loaded. Please choose another.");
  };

  const handleSubmit = async () => {
    if (hasSubmitted.current) return;

    const invalidField = validate();
    const price = parsePrice(values.price);

    if (invalidField || price === null) {
      if (invalidField === 'image') {
        Keyboard.dismiss();
        scrollRef.current?.scrollTo({ y: 0 });
      } else {
        const inputs = { name: nameRef, price: priceRef, description: descriptionRef };
        inputs[invalidField ?? 'price'].current?.focus();
      }
      return;
    }

    hasSubmitted.current = true;
    setIsSubmitting(true);
    setSaveFailed(false);
    Keyboard.dismiss();

    try {
      await onSubmit({
        name: values.name.trim(),
        price,
        description: values.description.trim(),
        image: values.image,
      });
    } catch (error) {
      if (__DEV__) console.warn('Could not save product', error);
      setSaveFailed(true);
      setIsSubmitting(false);
      hasSubmitted.current = false;
    }
  };

  return (
    <KeyboardAvoidingView behavior={keyboardBehavior} style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
          onPress={onBack}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={styles.heading} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        onLayout={onScrollViewLayout}
        style={styles.scroll}
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <ProductImageField
          uri={values.image}
          error={errors.image}
          onChange={handleImageChange}
          onLoadError={handleImageError}
        />
        <FormField
          {...fieldProps('name')}
          ref={nameRef}
          label="Product Name"
          placeholder="Enter product name"
          value={values.name}
          error={errors.name}
          onChangeText={(text) => setValue('name', text)}
          maxLength={80}
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => priceRef.current?.focus()}
        />
        <FormField
          {...fieldProps('price')}
          ref={priceRef}
          label="Price (₹)"
          placeholder="Enter price in INR"
          value={values.price}
          error={errors.price}
          onChangeText={(text) => setValue('price', text)}
          maxLength={10}
          keyboardType="decimal-pad"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => descriptionRef.current?.focus()}
        />
        <FormField
          {...fieldProps('description')}
          ref={descriptionRef}
          label="Description"
          placeholder="Describe your product..."
          value={values.description}
          error={errors.description}
          onChangeText={(text) => setValue('description', text)}
          maxLength={300}
          multiline
        />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        {saveFailed && (
          <View style={styles.saveError}>
            <FieldError message="Your product couldn't be saved. Please try again." />
          </View>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={submitLabel}
          accessibilityState={{ disabled: isSubmitting, busy: isSubmitting }}
          disabled={isSubmitting}
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.submit,
            (pressed || isSubmitting) && styles.submitDimmed,
          ]}
        >
          {isSubmitting ? (
            <ActivityIndicator color={colors.background} />
          ) : (
            <Text style={styles.submitText}>{submitLabel}</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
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
  headerText: {
    flex: 1,
  },
  heading: {
    ...typography.heading,
    fontSize: 24,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    marginTop: 2,
    color: colors.textSecondary,
  },
  scroll: {
    flex: 1,
  },
  form: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  saveError: {
    marginBottom: spacing.md,
  },
  submit: {
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.md,
  },
  submitDimmed: {
    opacity: 0.7,
  },
  submitText: {
    ...typography.cardTitle,
    color: colors.background,
  },
});
