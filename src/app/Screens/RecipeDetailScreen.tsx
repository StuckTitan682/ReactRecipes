import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';

import {
  getRecipes,
  deleteRecipe,
} from '../../services/recipeStorageService';

import { recipeImages, getRecipeImageSource } from '../../data/recipeImages';
import recipeTypes from '../../data/recipetypes.json';

import type { Recipe } from '../../models/Recipe';

import { styles, colors } from '../Screens/styles/RecipeDetailScreen.styles';

type Props = {
  recipeId: string;
};

const icons = {
  back: require('../../../assets/icons/arrow_back.png'),
  edit: require('../../../assets/icons/edit_icon.png'),
  delete: require('../../../assets/icons/delete_icon.png'),
};

export default function RecipeDetailScreen({
  recipeId,
}: Props) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Reload when returning from the edit screen.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadRecipe() {
        setLoading(true);
        setError(false);

        try {
          const recipes = await getRecipes();

          if (active) {
            const found = recipes.find(
              item => item.id === recipeId
            );

            setRecipe(found ?? null);
          }
        } catch (err) {
          console.error('Failed to load recipe:', err);

          if (active) {
            setError(true);
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }

      loadRecipe();

      return () => {
        active = false;
      };
    }, [recipeId])
  );

  const getTypeName = (type: string) => {
    return (
      recipeTypes.find(item => item.id === type)?.name ??
      type
    );
  };

  const getImageSource = (image: string) => {
    if (!image) return undefined;

    if (/^(file|content|https?|asset|data):/.test(image)) {
      return { uri: image };
    }

    return recipeImages[image];
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleEdit = () => {
  if (!recipe || !recipe.id.startsWith('custom-')) return;

  router.push({
    pathname: '/edit-recipe/[editRecipeId]',
    params: {
      editRecipeId: recipe.id,
    },
  });
};

  const handleDelete = () => {
    if (!recipe || deleting) return;

    Alert.alert(
      'Delete recipe?',
      `Are you sure you want to delete "${recipe.title}"? This cannot be undone.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);

            try {
              await deleteRecipe(recipe.id);

              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/');
              }
            } catch (err) {
              console.error('Failed to delete recipe:', err);

              Alert.alert(
                'Delete failed',
                'Please try again.'
              );

              setDeleting(false);
            }
          },
        },
      ]
    );
  };

  const imageSource = recipe
    ? getImageSource(recipe.image)
    : undefined;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Top navigation */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Image
              source={icons.back}
              style={styles.backIcon}
              resizeMode="contain"
            />

            <Text style={styles.backText}>
              Back
            </Text>
          </Pressable>

          {recipe?.id.startsWith('custom-') && (
            <View style={styles.headerActions}>
                <Pressable
                style={styles.iconButton}
                onPress={handleEdit}
                disabled={!recipe || loading || deleting}
                accessibilityRole="button"
                accessibilityLabel="Edit recipe"
                >
                <Image
                    source={icons.edit}
                    style={styles.editIcon}
                    resizeMode="contain"
                />
                </Pressable>

                <Pressable
                style={styles.iconButton}
                onPress={handleDelete}
                disabled={!recipe || loading || deleting}
                accessibilityRole="button"
                accessibilityLabel="Delete recipe"
                >
                <Image
                    source={icons.delete}
                    style={styles.deleteIcon}
                    resizeMode="contain"
                />
                </Pressable>
          </View>
        )}
        </View>

        {loading ? (
          <View style={styles.centerContent}>
            <ActivityIndicator
              size="large"
              color={colors.primaryDark}
            />
          </View>
        ) : error || !recipe ? (
          <View style={styles.centerContent}>
            <Text style={styles.errorText}>
              {error
                ? 'Unable to load recipe.'
                : 'Recipe not found.'}
            </Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Recipe image */}
            <View style={styles.imageContainer}>
                <Image
                    source={getRecipeImageSource(recipe.image)}
                    style={styles.recipeImage}
                    resizeMode="cover"
                    accessibilityLabel={recipe.title}
                />
            </View>

            <View style={styles.content}>

              {/* Recipe type */}
              <View style={styles.recipeTypeContainer}>
                <Text style={styles.recipeType}>
                  {getTypeName(recipe.type)}
                </Text>
              </View>

              {/* Recipe title */}
              <Text style={styles.recipeTitle}>
                {recipe.title}
              </Text>

              {/* Ingredients */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  Ingredients
                </Text>

                {recipe.ingredients.map((ingredient, index) => (
                  <View
                    key={`${index}-${ingredient}`}
                    style={styles.listItem}
                  >
                    <Text style={styles.bullet}>
                      •
                    </Text>

                    <Text style={styles.itemText}>
                      {ingredient}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Steps */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  Steps
                </Text>

                {recipe.instructions.map((step, index) => (
                  <View
                    key={`${index}-${step}`}
                    style={styles.stepItem}
                  >
                    <Text style={styles.stepNumber}>
                      {index + 1}.
                    </Text>

                    <Text style={styles.itemText}>
                      {step}
                    </Text>
                  </View>
                ))}
              </View>

            </View>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}