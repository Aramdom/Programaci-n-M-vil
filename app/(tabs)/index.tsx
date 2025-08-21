import { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

const recipes = [
  {
    id: "1",
    title: "Tacos de Carne Asada",
    ingredients: ["Carne asada", "Tortillas", "Cebolla", "Cilantro", "Salsa"],
    steps: ["Cocinar la carne", "Picar la cebolla y el cilantro", "Servir en tortilla con salsa"]
  },
  {
    id: "2",
    title: "Spaghetti a la Boloñesa",
    ingredients: ["Spaghetti", "Carne molida", "Tomate", "Cebolla", "Ajo"],
    steps: ["Cocer la pasta", "Preparar la salsa boloñesa", "Servir la pasta con salsa"]
  },
  {
    id: "3",
    title: "Guacamole",
    ingredients: ["Aguacate", "Cebolla", "Jitomate", "Limón", "Sal"],
    steps: ["Aplastar aguacates", "Mezclar con jitomate y cebolla", "Agregar limón y sal al gusto"]
  }
];

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filteredRecipes = recipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>Recetas</Text>

      <TextInput
        placeholder="Buscar receta..."
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 8,
          marginBottom: 16,
        }}
      />

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 12,
              marginBottom: 8,
              backgroundColor: "#f2f2f2",
              borderRadius: 8,
            }}
            onPress={() => router.push({ pathname: "/Details", params: { recipe: JSON.stringify(item) } })}
          >
            <Text style={{ fontSize: 18, fontWeight: "600" }}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
