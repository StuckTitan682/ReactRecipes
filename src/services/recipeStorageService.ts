import AsyncStorage from '@react-native-async-storage/async-storage';
import defaultRecipes from '../data/recipes.json';

import type { Recipe } from '../models/Recipe';

const STORAGE_KEY = '@user_recipes';

export const getRecipes = async (): Promise<Recipe[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    const customRecipes: Recipe[] = data ? JSON.parse(data) : [];

    return [...defaultRecipes, ...customRecipes];
  } catch (error) {
    console.error('Error loading recipes:', error);
    throw error;
  }
};

export const addRecipe = async (
  recipe: Omit<Recipe, 'id'>
): Promise<Recipe> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    const customRecipes: Recipe[] = data ? JSON.parse(data) : [];

    const newRecipe: Recipe = {
      ...recipe,
      id: `custom-${Date.now()}`,
    };

    const updatedRecipes = [...customRecipes, newRecipe];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecipes)
    );

    return newRecipe;
  } catch (error) {
    console.error('Error saving recipe:', error);
    throw error;
  }
};