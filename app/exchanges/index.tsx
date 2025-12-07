// app/(tabs)/exchanges/index.tsx
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function ExchangesIndex() {
  const goToCreate = () => {
    router.push("/(tabs)/exchanges/create");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Exchanges</Text>

      <TouchableOpacity style={styles.button} onPress={goToCreate}>
        <Text style={styles.buttonText}>+ Create Exchange</Text>
      </TouchableOpacity>

      <Text style={styles.emptyText}>Пока нет обменов.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1a20", padding: 20 },
  title: { color: "white", fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  button: {
    backgroundColor: "#2ab885",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
  emptyText: { color: "#999", marginTop: 10 },
});
