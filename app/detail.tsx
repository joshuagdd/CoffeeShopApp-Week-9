import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Detail() {
  const { name, price, desc } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.bigName}>{name}</Text>
      <Text style={styles.price}>{price}</Text>
      <Text style={styles.desc}>{desc}</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back to Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  bigName: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },
  price: {
    fontSize: 22,
    marginBottom: 10,
  },
  desc: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
  },
});