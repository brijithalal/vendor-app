import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface PickerNotice {
  message: string;
  /** What the user can do about it, when there is something to do. */
  action?: 'retry-camera' | 'open-settings';
}

const pickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  quality: 0.8,
};

/**
 * Takes or chooses a product photo and reports its URI through `onPicked`.
 * Cancelling is not an error. Denied permissions and failures set `notice`.
 */
export function useProductImagePicker(onPicked: (uri: string) => void) {
  const [notice, setNotice] = useState<PickerNotice | null>(null);
  const isBusy = useRef(false);

  const handleResult = useCallback(
    (result: ImagePicker.ImagePickerResult) => {
      if (!result.canceled && result.assets[0]) {
        onPicked(result.assets[0].uri);
      }
    },
    [onPicked],
  );

  // Android may destroy the activity while the camera is open; recover that photo.
  useEffect(() => {
    let isMounted = true;

    ImagePicker.getPendingResultAsync()
      .then((result) => {
        if (isMounted && result && 'canceled' in result) handleResult(result);
      })
      .catch(() => {
        // Nothing to recover.
      });

    return () => {
      isMounted = false;
    };
  }, [handleResult]);

  /** Runs one picker at a time and turns unexpected failures into a notice. */
  const run = async (task: () => Promise<void>, failureMessage: string) => {
    if (isBusy.current) return;
    isBusy.current = true;
    setNotice(null);

    try {
      await task();
    } catch {
      setNotice({ message: failureMessage });
    } finally {
      isBusy.current = false;
    }
  };

  const takePhoto = () =>
    run(async () => {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        setNotice(
          permission.canAskAgain
            ? {
                message:
                  'Camera access is needed to take a photo. Try again, or choose one from your gallery.',
                action: 'retry-camera',
              }
            : {
                message:
                  'Camera access is turned off. Enable it in Settings, or choose a photo from your gallery.',
                action: 'open-settings',
              },
        );
        return;
      }

      handleResult(await ImagePicker.launchCameraAsync(pickerOptions));
    }, "The camera couldn't be opened. Choose a photo from your gallery instead.");

  // The system photo picker only shares the photo the user selects, so it needs no permission.
  const chooseFromGallery = () =>
    run(
      async () => handleResult(await ImagePicker.launchImageLibraryAsync(pickerOptions)),
      "The gallery couldn't be opened. Please try again.",
    );

  return { notice, takePhoto, chooseFromGallery };
}
