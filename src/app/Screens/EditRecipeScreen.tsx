import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

import { getRecipes, updateRecipe } from '../../services/recipeStorageService';

import { saveRecipeImage } from '../../services/imageStorageService';
import { getRecipeImageSource } from '../../data/recipeImages';

import recipeTypes from '../../data/recipetypes.json';

import type { Recipe } from '../../models/Recipe';

import {styles, colors } from './styles/EditRecipeScreen.styles';

const icons = {
  back: require('../../../assets/icons/arrow_back.png'),
  utensils: require('../../../assets/icons/food_type_icon.png'),
  down: require('../../../assets/icons/arrow_down.png'),
  camera: require('../../../assets/icons/camera_icon.png'),
};

type Props = {
  recipeId: string;
};

type FormErrors = {
  name?: string;
  type?: string;
  ingredients?: string;
  steps?: string;
};

export default function EditRecipeScreen({ recipeId }: Props) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const [recipeType, setRecipeType] = useState('');
  const [recipeName, setRecipeName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');

  const [imageUri, setImageUri] = useState('');
  const [newImageSelected, setNewImageSelected] = useState(false);

  const [showTypes, setShowTypes] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});

  // Load existing recipe data
  useEffect(() => {
    let active = true;

    async function loadRecipe() {
      setLoading(true);
      setLoadError('');

      try {
        const recipes = await getRecipes();

        const selected = recipes.find(
          item => item.id === recipeId
        );

        if (!active) return;

        if (!selected) {
          setLoadError('Recipe not found.');
          return;
        }

        if (!selected.id.startsWith('custom-')) {
          setLoadError('This recipe is read-only.');
          return;
        }

        setRecipe(selected);
        setRecipeType(selected.type);
        setRecipeName(selected.title);

        setIngredients(
          selected.ingredients.join('\n')
        );

        setSteps(
          selected.instructions.join('\n')
        );

        setImageUri(selected.image || '');
        setNewImageSelected(false);
      } catch (error) {
        console.error('Failed to load recipe:', error);

        if (active) {
          setLoadError('Unable to load recipe.');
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
  }, [recipeId]);

  // Get selected recipe type name
  const selectedTypeName =
    recipeTypes.find(type => type.id === recipeType)?.name ??
    'Select a type';

  // Change recipe photo
  const handleChangePhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
        setNewImageSelected(true);
      }
    } catch (error) {
      console.error('Failed to select photo:', error);

      Alert.alert(
        'Image selection failed',
        'Please try selecting another photo.'
      );
    }
  };

  // Convert ingredients into an array
  const parseIngredients = (): string[] => {
    return ingredients
      .split(/[,\n]+/)
      .map(item => item.trim())
      .filter(Boolean);
  };

  // Convert steps into an array
  const parseSteps = (): string[] => {
    return steps
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean);
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!recipeTypes.some(type => type.id === recipeType)) {
      newErrors.type = 'Please select a recipe type.';
    }

    if (!recipeName.trim()) {
      newErrors.name = 'Recipe name is required.';
    }

    if (parseIngredients().length === 0) {
      newErrors.ingredients = 'Add at least one ingredient.';
    }

    if (parseSteps().length === 0) {
      newErrors.steps = 'Add at least one cooking step.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Save updated recipe
  const handleSaveChanges = async () => {
    if (
      !recipe ||
      !recipe.id.startsWith('custom-') ||
      saving
    ) {
      return;
    }

    if (!validateForm()) return;

    setSaving(true);

    try {
      let savedImage = imageUri;

      if (newImageSelected && imageUri) {
        savedImage = await saveRecipeImage(imageUri);
      }

      const updatedRecipe: Recipe = {
        ...recipe,
        title: recipeName.trim(),
        type: recipeType,
        image: savedImage,
        ingredients: parseIngredients(),
        instructions: parseSteps(),
      };

      await updateRecipe(updatedRecipe);

      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace({
          pathname: '/recipes/[recipeId]',
          params: {
            recipeId: recipe.id,
          },
        });
      }
    } catch (error) {
      console.error('Failed to update recipe:', error);

      Alert.alert(
        'Save failed',
        'Your changes could not be saved. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Navigate back
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // Warn about unsaved changes
  const handleBack = () => {
    if (saving) return;

    const hasChanges =
      recipeName !== (recipe?.title ?? '') ||
      recipeType !== (recipe?.type ?? '') ||
      ingredients !== (recipe?.ingredients.join('\n') ?? '') ||
      steps !== (recipe?.instructions.join('\n') ?? '') ||
      newImageSelected;

    if (!hasChanges) {
      goBack();
      return;
    }

    Alert.alert(
      'Discard changes?',
      'Your unsaved changes will be lost.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: goBack,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>

          {/* Header */}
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

            <Text style={styles.headerTitle}>
              Edit Recipe
            </Text>

            <View style={styles.headerSpacer} />
          </View>

          {/* Loading */}
          {loading ? (
            <View style={styles.centerContent}>
              <ActivityIndicator
                size="large"
                color={colors.primaryDark}
              />
            </View>

          ) : loadError || !recipe ? (

            <View style={styles.centerContent}>
              <Text style={styles.errorText}>
                {loadError || 'Recipe not found.'}
              </Text>
            </View>

          ) : (

            <ScrollView
              style={styles.flex}
              contentContainerStyle={styles.form}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >

              {/* Recipe Type */}
              <View style={styles.field}>
                <Text style={styles.label}>
                  Recipe Type
                </Text>

                <Pressable
                  style={styles.selectButton}
                  onPress={() => setShowTypes(previous => !previous)}
                  accessibilityRole="button"
                  accessibilityState={{
                    expanded: showTypes,
                  }}
                >
                  <Image
                    source={icons.utensils}
                    style={styles.utensilsIcon}
                    resizeMode="contain"
                  />

                  <Text style={styles.selectText}>
                    {selectedTypeName}
                  </Text>

                  <Image
                    source={icons.down}
                    style={[
                      styles.chevronIcon,
                      showTypes && styles.rotatedIcon,
                    ]}
                    resizeMode="contain"
                  />
                </Pressable>

                {showTypes && (
                  <View style={styles.dropdown}>
                    {recipeTypes.map(type => (
                      <Pressable
                        key={type.id}
                        style={[
                          styles.dropdownOption,
                          recipeType === type.id &&
                            styles.selectedOption,
                        ]}
                        onPress={() => {
                          setRecipeType(type.id);
                          setShowTypes(false);

                          setErrors(previous => ({
                            ...previous,
                            type: undefined,
                          }));
                        }}
                        accessibilityRole="button"
                        accessibilityState={{
                          selected: recipeType === type.id,
                        }}
                      >
                        <Text style={styles.optionText}>
                          {type.name}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}

                {errors.type && (
                  <Text style={styles.errorText}>
                    {errors.type}
                  </Text>
                )}
              </View>

              {/* Recipe Name */}
              <View style={styles.field}>
                <Text style={styles.label}>
                  Recipe Name
                  <Text style={styles.required}> *</Text>
                </Text>

                <TextInput
                  style={[
                    styles.input,
                    errors.name && styles.inputError,
                  ]}
                  value={recipeName}
                  onChangeText={value => {
                    setRecipeName(value);

                    setErrors(previous => ({
                      ...previous,
                      name: undefined,
                    }));
                  }}
                  placeholder="Enter recipe name"
                  placeholderTextColor={colors.placeholder}
                  maxLength={100}
                  autoCapitalize="words"
                />

                {errors.name && (
                  <Text style={styles.errorText}>
                    {errors.name}
                  </Text>
                )}
              </View>

              {/* Recipe Image */}
              <View style={styles.field}>
                <Text style={styles.label}>
                  Image
                </Text>

                <View style={styles.imageRow}>

                  {/* Existing Image Preview */}
                  <View style={styles.imagePreviewContainer}>
                    <Image
                      source={getRecipeImageSource(imageUri)}
                      style={styles.imagePreview}
                      resizeMode={imageUri ? 'cover' : 'contain'}
                      accessibilityLabel="Recipe image preview"
                    />
                  </View>

                  {/* Change Photo Button */}
                  <Pressable
                    style={styles.changePhotoButton}
                    onPress={handleChangePhoto}
                    accessibilityRole="button"
                    accessibilityLabel="Change recipe photo"
                  >
                    <Image
                      source={icons.camera}
                      style={styles.cameraIcon}
                      resizeMode="contain"
                    />

                    <Text style={styles.changePhotoText}>
                      Change Photo
                    </Text>
                  </Pressable>
                </View>
              </View>

              {/* Ingredients */}
              <View style={styles.field}>
                <Text style={styles.label}>
                  Ingredients
                  <Text style={styles.required}> *</Text>
                </Text>

                <TextInput
                  style={[
                    styles.input,
                    styles.ingredientsInput,
                    errors.ingredients && styles.inputError,
                  ]}
                  value={ingredients}
                  onChangeText={value => {
                    setIngredients(value);

                    setErrors(previous => ({
                      ...previous,
                      ingredients: undefined,
                    }));
                  }}
                  placeholder="Enter ingredients, separated by commas or new lines..."
                  placeholderTextColor={colors.placeholder}
                  multiline
                  textAlignVertical="top"
                />

                {errors.ingredients && (
                  <Text style={styles.errorText}>
                    {errors.ingredients}
                  </Text>
                )}
              </View>

              {/* Steps */}
              <View style={styles.field}>
                <Text style={styles.label}>
                  Steps
                  <Text style={styles.required}> *</Text>
                </Text>

                <TextInput
                  style={[
                    styles.input,
                    styles.stepsInput,
                    errors.steps && styles.inputError,
                  ]}
                  value={steps}
                  onChangeText={value => {
                    setSteps(value);

                    setErrors(previous => ({
                      ...previous,
                      steps: undefined,
                    }));
                  }}
                  placeholder="Enter cooking steps, one per line..."
                  placeholderTextColor={colors.placeholder}
                  multiline
                  textAlignVertical="top"
                />

                {errors.steps && (
                  <Text style={styles.errorText}>
                    {errors.steps}
                  </Text>
                )}
              </View>

              {/* Save Changes */}
              <Pressable
                style={({ pressed }) => [
                  styles.saveButton,
                  pressed && styles.buttonPressed,
                  saving && styles.buttonDisabled,
                ]}
                onPress={handleSaveChanges}
                disabled={saving}
                accessibilityRole="button"
              >
                {saving ? (
                  <ActivityIndicator color={colors.text} />
                ) : (
                  <Text style={styles.saveButtonText}>
                    Save Changes
                  </Text>
                )}
              </Pressable>

            </ScrollView>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}