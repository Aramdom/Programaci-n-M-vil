import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function DetailsScreen() {
  const { recipe } = useLocalSearchParams();
  const parsedRecipe = recipe ? JSON.parse(recipe as string) : null;

  if (!parsedRecipe) {
    return <Text>No se encontró la receta</Text>;
  }
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 12 }}>
        {parsedRecipe.title}
      </Text>

      <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 6 }}>ingredientes:</Text>
      {parsedRecipe.ingredients.map((ing: string, idx: number) => (
        <Text key={idx} style={{ fontSize: 16, marginLeft: 8 }}>• {ing}</Text>
      ))}

      <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 16, marginBottom: 6 }}>Pasos:</Text>
      {parsedRecipe.steps.map((step: string, idx: number) => (
        <Text key={idx} style={{ fontSize: 16, marginLeft: 8 }}>{idx + 1}. {step}</Text>
      ))}
    </View>
  );
}
