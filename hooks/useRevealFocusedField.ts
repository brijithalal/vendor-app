import { useRef } from 'react';
import { Keyboard, type LayoutChangeEvent, type ScrollViewInstance } from 'react-native';

/** Space left above the focused field's label. */
const TOP_GAP = 8;

/**
 * Keeps the focused form field, including its label, above the keyboard.
 * Fields must be direct children of the ScrollView's content.
 */
export function useRevealFocusedField<Field extends string>() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const offsets = useRef<Partial<Record<Field, number>>>({});
  const focusedField = useRef<Field | null>(null);

  const reveal = () => {
    const field = focusedField.current;
    const y = field ? offsets.current[field] : undefined;

    if (y !== undefined && Keyboard.isVisible()) {
      scrollRef.current?.scrollTo({ y: Math.max(y - TOP_GAP, 0) });
    }
  };

  const fieldProps = (field: Field) => ({
    onContainerLayout: (event: LayoutChangeEvent) => {
      offsets.current[field] = event.nativeEvent.layout.y;
    },
    onFocus: () => {
      focusedField.current = field;
      reveal();
    },
  });

  // The ScrollView shrinks once the keyboard is open, so `reveal` also runs on its layout.
  return { scrollRef, fieldProps, onScrollViewLayout: reveal };
}
