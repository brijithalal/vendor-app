import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useState, type ComponentProps } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { FieldError } from '@/components/FormField';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useProductImagePicker } from '@/hooks/useProductImagePicker';

interface ProductImageFieldProps {
  uri: string;
  error?: string;
  onChange: (uri: string) => void;
  /** Called when the chosen file cannot be displayed. */
  onLoadError: () => void;
}

export function ProductImageField({ uri, error, onChange, onLoadError }: ProductImageFieldProps) {
  const { notice, takePhoto, chooseFromGallery } = useProductImagePicker(onChange);

  return (
    <View>
      <View style={[styles.area, !uri && styles.areaEmpty, !!error && styles.areaInvalid]}>
        {uri ? (
          // The key resets the loading state whenever a different photo is chosen.
          <Preview key={uri} uri={uri} onRemove={() => onChange('')} onLoadError={onLoadError} />
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add product photo from gallery"
            onPress={chooseFromGallery}
            style={styles.placeholder}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="camera-outline" size={30} color={colors.accentText} />
            </View>
            <Text style={styles.title}>Add Product Photo</Text>
            <Text style={styles.hint}>Take a photo or choose from gallery</Text>
          </Pressable>
        )}
      </View>

      {!!error && <FieldError message={error} />}

      <View style={styles.actions}>
        <ActionButton
          icon="camera-outline"
          label={uri ? 'Retake Photo' : 'Take Photo'}
          onPress={takePhoto}
        />
        <ActionButton
          icon="images-outline"
          label={uri ? 'Change Photo' : 'Choose from Gallery'}
          onPress={chooseFromGallery}
        />
      </View>

      {notice && (
        <View style={styles.notice} accessibilityLiveRegion="polite">
          <Text style={styles.noticeText}>{notice.message}</Text>
          {notice.action && (
            <Pressable
              accessibilityRole="button"
              hitSlop={12}
              onPress={
                notice.action === 'retry-camera' ? takePhoto : () => Linking.openSettings()
              }
            >
              <Text style={styles.noticeAction}>
                {notice.action === 'retry-camera' ? 'Try again' : 'Open Settings'}
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

interface PreviewProps {
  uri: string;
  onRemove: () => void;
  onLoadError: () => void;
}

function Preview({ uri, onRemove, onLoadError }: PreviewProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');

  return (
    <>
      <Image
        source={{ uri }}
        accessibilityLabel="Selected product photo"
        resizeMode="contain"
        resizeMethod="resize"
        onLoad={() => setStatus('loaded')}
        onError={() => {
          setStatus('failed');
          onLoadError();
        }}
        style={styles.image}
      />
      {status === 'loading' && (
        <ActivityIndicator color={colors.accentText} style={StyleSheet.absoluteFill} />
      )}
      {status === 'failed' && (
        <View style={[StyleSheet.absoluteFill, styles.unavailable]}>
          <Ionicons name="image-outline" size={48} color={colors.inactive} />
          <Text style={styles.hint}>Image unavailable</Text>
        </View>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Remove photo"
        hitSlop={8}
        onPress={onRemove}
        style={styles.remove}
      >
        <Ionicons name="trash-outline" size={16} color={colors.textPrimary} />
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </>
  );
}

interface ActionButtonProps {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
}

function ActionButton({ icon, label, onPress }: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
    >
      <Ionicons name={icon} size={18} color={colors.accentText} />
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  area: {
    height: 220,
    overflow: 'hidden',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'solid',
    borderRadius: radius.lg,
  },
  areaEmpty: {
    borderStyle: 'dashed',
  },
  areaInvalid: {
    borderColor: colors.error,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  iconCircle: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    backgroundColor: colors.accentMuted,
    borderRadius: radius.pill,
  },
  title: {
    ...typography.cardTitle,
    color: colors.textPrimary,
  },
  hint: {
    ...typography.body,
    marginTop: spacing.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  unavailable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  remove: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
  },
  removeText: {
    ...typography.label,
    color: colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  action: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  actionPressed: {
    backgroundColor: colors.accentMuted,
  },
  actionText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  notice: {
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  noticeText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  noticeAction: {
    ...typography.body,
    fontWeight: '600',
    color: colors.accentText,
  },
});
