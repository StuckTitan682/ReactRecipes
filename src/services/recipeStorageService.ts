import AsyncStorage from '@react-native-async-storage/async-storage';

import defaultRecipes from '../data/recipes.json';
import type { Recipe } from '../models/Recipe';

const CUSTOM_KEY = '@custom_recipes';
const DELETED_KEY = '@deleted_recipe_ids';
const OVERRIDES_KEY = '@recipe_overrides';

// Read and parse data from AsyncStorage
async function readStorage<T>(
  key: string,
  fallback: T
): Promise<T> {
  const data = await AsyncStorage.getItem(key);

  return data ? (JSON.parse(data) as T) : fallback;
}

// Get all recipes
export async function getRecipes(): Promise<Recipe[]> {
  const [customRecipes, deletedIds, overrides] = await Promise.all([
    readStorage<Recipe[]>(CUSTOM_KEY, []),
    readStorage<string[]>(DELETED_KEY, []),
    readStorage<Record<string, Recipe>>(OVERRIDES_KEY, {}),
  ]);

  const allRecipes: Recipe[] = [
    ...defaultRecipes,
    ...customRecipes,
  ];

  return allRecipes
    .filter(recipe => !deletedIds.includes(recipe.id))
    .map(recipe => overrides[recipe.id] ?? recipe);
}

// Add a new recipe
export async function addRecipe(
  recipe: Omit<Recipe, 'id'>
): Promise<Recipe> {
  const customRecipes = await readStorage<Recipe[]>(
    CUSTOM_KEY,
    []
  );

  const newRecipe: Recipe = {
    ...recipe,
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  };

  await AsyncStorage.setItem(
    CUSTOM_KEY,
    JSON.stringify([...customRecipes, newRecipe])
  );

  return newRecipe;
}

// Update a user-created recipe
export async function updateRecipe(
  recipe: Recipe
): Promise<void> {
  if (!recipe.id.startsWith('custom-')) {
    throw new Error('Default recipes cannot be edited.');
  }

  const overrides = await readStorage<Record<string, Recipe>>(
    OVERRIDES_KEY,
    {}
  );

  await AsyncStorage.setItem(
    OVERRIDES_KEY,
    JSON.stringify({
      ...overrides,
      [recipe.id]: recipe,
    })
  );
}

// Delete a user-created recipe
export async function deleteRecipe(
  id: string
): Promise<void> {
  if (!id.startsWith('custom-')) {
    throw new Error('Default recipes cannot be deleted.');
  }

  const deletedIds = await readStorage<string[]>(
    DELETED_KEY,
    []
  );

  const updatedIds = [...new Set([...deletedIds, id])];

  await AsyncStorage.setItem(
    DELETED_KEY,
    JSON.stringify(updatedIds)
  );
}