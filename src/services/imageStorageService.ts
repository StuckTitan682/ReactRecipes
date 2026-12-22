import { File, Paths } from 'expo-file-system';

export async function saveRecipeImage(
  imageUri: string
): Promise<string> {
  const source = new File(imageUri);

  const extension = source.extension || '.jpg';

  const filename =
    `recipe-${Date.now()}-${Math.random().toString(36).slice(2, 9)}${extension}`;

  const destination = new File(Paths.document, filename);

  await source.copy(destination);

  return destination.uri;
}