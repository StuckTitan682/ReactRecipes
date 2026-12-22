import { router } from 'expo-router';
import HomeScreen from './HomeScreen';

export default function Index() {
  return (
    <HomeScreen
      onAdd={() => router.push('/add-recipe')}
      onOpen={recipe =>
        router.push({
          pathname: '/recipes/[id]',
          params: { id: recipe.id },
        })
      }
    />
  );
}