import { Text, View } from "react-native";

export default function Cart() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>🛒 Cart</Text>
      <Text>No items yet</Text>
    </View>
  );
}