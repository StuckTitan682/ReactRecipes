import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';

import { getRecipes } from '../services/recipeStorageService';
import { recipeImages } from '../data/recipeImages';

import recipeTypes from '../data/recipetypes.json';

import type { Recipe } from '../models/Recipe';

import { styles } from './styles/HomeScreen.styles';

type Props = {
  onAdd: () => void;
  onOpen: (recipe: Recipe) => void;
};

const icons = {
  add: require('../../assets/icons/add_icon.png'),
  utensils: require('../../assets/icons/food_type_icon.png'),
  down: require('../../assets/icons/arrow_down.png'),
  right: require('../../assets/icons/arrow_right.png'),
};

export default function HomeScreen({ onAdd, onOpen }: Props) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedType, setSelectedType] = useState('all');
  const [showTypes, setShowTypes] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { width } = useWindowDimensions();

  // Responsive image sizing
  const contentWidth = Math.min(width, 760);
  const imageWidth = Math.min(
    120,
    Math.max(80, contentWidth * 0.27)
  );
  const imageHeight = imageWidth * 0.75;

  // Load recipes when the screen gains focus
  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadRecipes() {
        setLoading(true);
        setError(false);

        try {
          const data = await getRecipes();

          if (active) {
            setRecipes(data);
          }
        } catch (err) {
          console.error('Failed to load recipes:', err);

          if (active) {
            setError(true);
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }

      loadRecipes();

      return () => {
        active = false;
      };
    }, [])
  );

  // Filter recipes by selected type
  const filteredRecipes = recipes.filter(
    recipe =>
      selectedType === 'all' ||
      recipe.type === selectedType
  );

  // Get the display name of a recipe type
  const getTypeName = (id: string): string => {
    return (
      recipeTypes.find(type => type.id === id)?.name ??
      id
    );
  };

  const selectedTypeName =
    selectedType === 'all'
      ? 'All Types'
      : getTypeName(selectedType);

  // Support bundled images and locally saved image URIs
  const getImageSource = (recipe: Recipe) => {
    if (/^(file|content|https?|asset|data):/.test(recipe.image)) {
      return { uri: recipe.image };
    }

    return recipeImages[recipe.image];
  };

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
    setShowTypes(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Recipes
          </Text>

          <Pressable
            style={styles.addButton}
            onPress={onAdd}
            accessibilityRole="button"
            accessibilityLabel="Add recipe"
          >
            <Image
              source={icons.add}
              style={styles.addIcon}
              resizeMode="contain"
            />
          </Pressable>
        </View>

        {/* Recipe Type Filter */}
        <View style={styles.filterSection}>
          <Pressable
            style={styles.filterButton}
            onPress={() => setShowTypes(previous => !previous)}
            accessibilityRole="button"
            accessibilityLabel="Filter recipe types"
            accessibilityState={{ expanded: showTypes }}
          >
            <Image
              source={icons.utensils}
              style={styles.filterIcon}
              resizeMode="contain"
            />

            <Text style={styles.filterText}>
              {selectedTypeName}
            </Text>

            <Image
              source={icons.down}
              style={[
                styles.dropdownIcon,
                showTypes && styles.rotatedIcon,
              ]}
              resizeMode="contain"
            />
          </Pressable>

          {/* Category Dropdown */}
          {showTypes && (
            <ScrollView
              style={styles.dropdown}
              nestedScrollEnabled
              showsVerticalScrollIndicator
            >
              {[{ id: 'all', name: 'All Types' }, ...recipeTypes].map(
                type => (
                  <Pressable
                    key={type.id}
                    style={styles.option}
                    onPress={() => handleTypeSelect(type.id)}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected: selectedType === type.id,
                    }}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selectedType === type.id &&
                          styles.selectedOption,
                      ]}
                    >
                      {type.name}
                    </Text>
                  </Pressable>
                )
              )}
            </ScrollView>
          )}
        </View>

        {/* Loading / Error / Recipe List */}
        {loading ? (
          <View style={styles.centerContent}>
            <ActivityIndicator size="large" color="#89F336" />
          </View>
        ) : error ? (
          <View style={styles.centerContent}>
            <Text style={styles.emptyText}>
              Unable to load recipes.
            </Text>
          </View>
        ) : (
          <FlatList
            style={styles.list}
            data={filteredRecipes}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}

            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No recipes found.
              </Text>
            }

            renderItem={({ item }) => {
              const imageSource = getImageSource(item);

              return (
                <Pressable
                  style={styles.recipeRow}
                  onPress={() => onOpen(item)}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${item.title}`}
                >
                  {/* Recipe Image */}
                  {imageSource ? (
                    <Image
                      source={imageSource}
                      style={[
                        styles.recipeImage,
                        {
                          width: imageWidth,
                          height: imageHeight,
                        },
                      ]}
                      resizeMode="cover"
                    />
                  ) : (
                    <View
                      style={[
                        styles.imagePlaceholder,
                        {
                          width: imageWidth,
                          height: imageHeight,
                        },
                      ]}
                    />
                  )}

                  {/* Recipe Information */}
                  <View style={styles.recipeInfo}>
                    <View style={styles.recipeTypeContainer}>
                      <Text style={styles.recipeType}>
                        {getTypeName(item.type)}
                      </Text>
                    </View>

                    <Text style={styles.recipeTitle} numberOfLines={2}>
                      {item.title}
                    </Text>

                  </View>

                  {/* Navigation Arrow */}
                  <Image
                    source={icons.right}
                    style={styles.chevronIcon}
                    resizeMode="contain"
                  />
                </Pressable>
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}