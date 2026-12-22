import type { ImageSourcePropType } from 'react-native';

export const recipeImages: Record<string, ImageSourcePropType> = {
  'nasi-lemak': require('../../assets/recipes/nasi-lemak.jpg'),

  'roti-canai': require('../../assets/recipes/roti-canai.jpg'),

  'char-kway-teow': require('../../assets/recipes/char-kway-teow.jpg'),

  'ayam-masak-merah': require('../../assets/recipes/ayam-masak-merah.jpg'),

  'kuih-lapis': require('../../assets/recipes/kuih-lapis.jpg'),

  'nasi-kerabu': require('../../assets/recipes/nasi-kerabu.jpg'),
};

export function getRecipeImageSource(
  image?: string
): ImageSourcePropType {
  if (!image?.trim()) return require('../../assets/icons/food_placeholder.png');

  if (/^(file|content|https?|asset|data):/.test(image)) {
    return { uri: image };
  }

  return recipeImages[image] ?? require('../../assets/icons/food_placeholder.png');
}