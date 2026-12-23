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

import { getRecipes } from '../../services/recipeStorageService';
import { recipeImages, getRecipeImageSource } from '../../data/recipeImages';

import recipeTypes from '../../data/recipetypes.json';

import type { Recipe } from '../../models/Recipe';

import { styles } from './styles/HomeScreen.styles';

type Props = {
  onAdd: () => void;
  onOpen: (recipe: Recipe) => void;
};

export default function HomeScreen({ onAdd, onOpen }: Props) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedType, setSelectedType] = useState('all');
  const [showTypes, setShowTypes] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { width } = useWindowDimensions();

  // REcipe image aspect ratio calculation
  const contentWidth = Math.min(width, 760);
  const imageWidth = Math.min(
    120,
    Math.max(80, contentWidth * 0.27)
  );
  const imageHeight = imageWidth * 0.75;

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
          console.error('Unable to load recipes:', err);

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

  // Filter logic
  const filteredRecipes = recipes.filter(
    recipe =>
      selectedType === 'all' ||
      recipe.type === selectedType
  );

  // Recipe type name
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

  // Get recipe image
  const getImageSource = (recipe: Recipe) => {
    if (!recipe.image) return undefined;

    if (/^(file|content|https?|asset|data):/.test(recipe.image)) {
      return { uri: recipe.image };
    }

    return recipeImages[recipe.image];
  };

  const recipeTypeSelected = (type: string) => {
    setSelectedType(type);
    setShowTypes(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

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
              source={require('../../../assets/icons/add_icon.png')}
              style={styles.addIcon}
              resizeMode="contain"
            />
          </Pressable>
        </View>

        <View style={styles.filterSection}>
          <Pressable
            style={styles.filterButton}
            onPress={() => setShowTypes(previous => !previous)}
            accessibilityRole="button"
            accessibilityLabel="Filter recipe types"
            accessibilityState={{ expanded: showTypes }}
          >
            <Image
              source={require('../../../assets/icons/food_type_icon.png')}
              style={styles.filterIcon}
              resizeMode="contain"
            />

            <Text style={styles.filterText}>
              {selectedTypeName}
            </Text>

            <Image
              source={require('../../../assets/icons/arrow_down.png')}
              style={[
                styles.dropdownIcon,
                showTypes && styles.rotatedIcon,
              ]}
              resizeMode="contain"
            />
          </Pressable>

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
                    onPress={() => recipeTypeSelected(type.id)}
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
                    <Image
                      source={getRecipeImageSource(item.image)}
                      style={[
                        styles.recipeImage,
                        {
                          width: imageWidth,
                          height: imageHeight,
                        },
                      ]}
                      resizeMode="cover"
                    />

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

                  <Image
                    source={require('../../../assets/icons/arrow_right.png')}
                    style={styles.arrowForwardIcon}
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