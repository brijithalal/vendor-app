import { Directory, File, Paths } from 'expo-file-system';

const FOLDER_NAME = 'product-images';

const getFolder = () => new Directory(Paths.document, FOLDER_NAME);

/**
 * Copies a picked photo out of the cache, which the system may clear at any time,
 * into the app's documents folder. Returns the URI of the permanent copy.
 */
export async function saveProductImage(uri: string, name: string): Promise<string> {
  const folder = getFolder();
  folder.create({ intermediates: true, idempotent: true });

  const source = new File(uri);
  const destination = new File(folder, `${name}${source.extension || '.jpg'}`);
  await source.copy(destination);

  return destination.uri;
}

/** Removes a saved photo that no product uses. Sample photos are online, so there is no file. */
export function deleteProductImage(uri: string): void {
  if (!uri.startsWith('file:')) return;

  try {
    new File(uri).delete();
  } catch (error) {
    if (__DEV__) console.warn('Could not delete product image', error);
  }
}

/** iOS can move the documents folder between app updates, so point saved photos at today's path. */
export function resolveProductImage(uri: string): string {
  const [, fileName] = uri.split(`/${FOLDER_NAME}/`);
  return uri.startsWith('file:') && fileName ? new File(getFolder(), fileName).uri : uri;
}
