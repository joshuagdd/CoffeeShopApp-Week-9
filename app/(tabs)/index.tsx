import { router } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const menuItems = [
  { id: "1", name: "Bioluminescent Brew", price: "₱120", desc: "Blueberry coffee with a smooth espresso base and bright berry sweetness. Finishes with a light tart note and a crisp, clean aftertaste." },
  { id: "2", name: "Purple Scythe Espresso", price: "₱140", desc: "Ube espresso with creamy sweetness and rich coffee depth. Smooth, full-bodied, and slightly nutty with a soft lingering finish." },
  { id: "3", name: "Crimson Blush Latte", price: "₱150", desc: "Strawberry latte with creamy milk and gentle fruit sweetness. Light, smooth, and comforting with a soft warm finish." },
  { id: "4", name: "Red Surge Americano", price: "₱130", desc: "Bold Americano with red berry notes and a strong espresso kick. Bright, sharp, and energizing with a clean finish." },
  { id: "5", name: "Blastwave Core Coffee", price: "₱160", desc: "Dark roast espresso with orange citrus and deep cocoa notes. Strong, rich, and intense with a bold citrus finish." },
];

export default function Menu() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Barrier Brews Cafe</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: ("/detail" as any),
                params: item,
              })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  card: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  name: { fontSize: 18, fontWeight: "bold" },
});