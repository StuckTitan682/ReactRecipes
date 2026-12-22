import { useLocalSearchParams } from 'expo-router';
import EditRecipeScreen from '../Screens/EditRecipeScreen';

export default function EditRecipeRoute() {
  const { editRecipeId } = useLocalSearchParams<{ editRecipeId: string }>();

  return <EditRecipeScreen recipeId={editRecipeId} />;
}