import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Exchanges() {
  const dummyExchanges = [
    {
      id: "1",
      name: "Friends Secret Santa",
      date: "2025-12-24",
      budget: "50 €",
    },
    {
      id: "2",
      name: "Work Secret Santa",
      date: "2025-12-20",
      budget: "30 €",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Exchanges</Text>

      {/* Create new exchange */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push("/exchanges/create-names")}
      >
        <Ionicons name="add-circle-outline" size={28} color="white" />
        <Text style={styles.addText}>Create New Exchange</Text>
      </TouchableOpacity>

      {/* List */}
      {dummyExchanges.map((ex) => (
        <TouchableOpacity
          key={ex.id}
          style={styles.card}
          onPress={() => router.push(`/exchanges/result?id=${ex.id}`)}
        >
          <Text style={styles.cardTitle}>{ex.name}</Text>

          <Text style={styles.cardInfo}>🎄 Date: {ex.date}</Text>
          <Text style={styles.cardInfo}>💰 Budget: {ex.budget}</Text>

          <View style={styles.viewBtn}>
            <Text style={styles.viewBtnText}>View</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0f1a20" },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  addBtn: {
    backgroundColor: "#2ab885",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  addText: {
    color: "white",
    fontSize: 18,
    marginLeft: 10,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#1d2b33",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  cardTitle: { color: "white", fontSize: 20, fontWeight: "bold" },
  cardInfo: {
    color: "white",
    marginTop: 6,
    fontSize: 16,
  },

  viewBtn: {
    marginTop: 15,
    backgroundColor: "#2ab885",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  viewBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
