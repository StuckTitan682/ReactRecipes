import { router } from 'expo-router';
import HomeScreen from './Screens/HomeScreen';

export default function Index() {
  return (
    <HomeScreen
      onAdd={() => router.push('/Screens/AddRecipeScreen')}
      onOpen={recipe =>
        router.push({
          pathname: '/recipes/[recipeId]',
          params: { recipeId: recipe.id },
        })
      }
    />
  );
}