import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Image,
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

import { addRecipe } from '../../services/recipeStorageService';
import { saveRecipeImage } from '../../services/imageStorageService';

import recipeTypes from '../../data/recipetypes.json';

import { styles, colors } from '../Screens/styles/AddRecipeScreen.styles';

const icons = {
  back: require('../../../assets/icons/arrow_back.png'),
  utensils: require('../../../assets/icons/food_type_icon.png'),
  down: require('../../../assets/icons/arrow_down.png'),
  camera: require('../../../assets/icons/camera_icon.png'),
};

type FormErrors = {
  type?: string;
  name?: string;
  ingredients?: string;
  steps?: string;
};

export default function AddRecipeScreen() {
  const [recipeType, setRecipeType] = useState(
    recipeTypes[0]?.id ?? ''
  );

  const [recipeName, setRecipeName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');

  const [imageUri, setImageUri] = useState<string | null>(null);

  const [showTypes, setShowTypes] = useState(false);
  const [saving, setSaving] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});

  const selectedTypeName =
    recipeTypes.find(type => type.id === recipeType)?.name ??
    'Select a type';

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Failed to select image:', error);

      Alert.alert(
        'Image selection failed',
        'Please try selecting an image again.'
      );
    }
  };

  const parseIngredients = (): string[] => {
    return ingredients
      .split(/[,\n]+/)
      .map(item => item.trim())
      .filter(Boolean);
  };

  const parseSteps = (): string[] => {
    return steps
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!recipeType) {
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

  const handleAddRecipe = async () => {
    if (saving || !validateForm()) return;

    setSaving(true);

    try {
      let savedImage = '';

      if (imageUri) {
        savedImage = await saveRecipeImage(imageUri);
      }

      await addRecipe({
        title: recipeName.trim(),
        type: recipeType,
        image: savedImage,
        ingredients: parseIngredients(),
        instructions: parseSteps(),
      });

      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    } catch (error) {
      console.error('Failed to save recipe:', error);

      Alert.alert(
        'Save failed',
        'Your recipe could not be saved. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    if (saving) return;

    const hasChanges =
      recipeName.trim() !== '' ||
      ingredients.trim() !== '' ||
      steps.trim() !== '' ||
      imageUri !== null ||
      recipeType !== (recipeTypes[0]?.id ?? '');

    const goBack = () => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    };

    if (!hasChanges) {
      goBack();
      return;
    }

    Alert.alert(
      'Discard recipe?',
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

              <Text style={styles.backText}>Back</Text>
            </Pressable>

            <Text style={styles.headerTitle}>
              Add Recipe
            </Text>

            <View style={styles.headerSpacer} />
          </View>

          {/* Form */}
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
                accessibilityState={{ expanded: showTypes }}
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
                placeholder="e.g. Nasi Lemak"
                placeholderTextColor={colors.placeholder}
                autoCapitalize="words"
                maxLength={100}
              />

              {errors.name && (
                <Text style={styles.errorText}>
                  {errors.name}
                </Text>
              )}
            </View>

            {/* Image */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Image
              </Text>

              <Pressable
                style={[
                  styles.imagePicker,
                  imageUri && styles.imagePickerSelected,
                ]}
                onPress={handlePickImage}
                accessibilityRole="button"
                accessibilityLabel={
                  imageUri
                    ? 'Change recipe image'
                    : 'Select recipe image'
                }
              >
                {imageUri ? (
                  <Image
                    source={{ uri: imageUri }}
                    style={styles.imagePreview}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.imagePrompt}>
                    <Image
                      source={icons.camera}
                      style={styles.cameraIcon}
                      resizeMode="contain"
                    />

                    <Text style={styles.imagePromptText}>
                      Tap to select image
                    </Text>
                  </View>
                )}
              </Pressable>

              {imageUri && (
                <Pressable
                  style={styles.removeImageButton}
                  onPress={() => setImageUri(null)}
                  accessibilityRole="button"
                >
                  <Text style={styles.removeImageText}>
                    Remove image
                  </Text>
                </Pressable>
              )}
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
                  styles.multilineInput,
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
                  styles.multilineInput,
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

            {/* Add Recipe Button */}
            <Pressable
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.buttonPressed,
                saving && styles.buttonDisabled,
              ]}
              onPress={handleAddRecipe}
              disabled={saving}
              accessibilityRole="button"
            >
              {saving ? (
                <ActivityIndicator color={colors.text} />
              ) : (
                <Text style={styles.submitText}>
                  Add Recipe
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}