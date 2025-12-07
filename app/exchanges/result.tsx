import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router } from "expo-router";

export default function Result() {
  const params = useLocalSearchParams();

  const name = params.name || "—";
  const date = params.date || "—";
  const budget = params.budget || "—";
  const note = params.note || "—";

  return (
    <ScrollView style={styles.container}>

      {/* HEADER WITH BACK BUTTON */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Result</Text>

        {/* пустой блок чтобы заголовок был по центру */}
        <View style={{ width: 28 }} />
      </View>

      <Text style={styles.title}>🎁 Secret Santa Result</Text>

      {/* EXCHANGE INFO CARD */}
      <View style={styles.card}>
        <Text style={styles.label}>Exchange name:</Text>
        <Text style={styles.value}>{name}</Text>

        <Text style={styles.label}>Date:</Text>
        <Text style={styles.value}>{date}</Text>

        <Text style={styles.label}>Budget:</Text>
        <Text style={styles.value}>{budget} €</Text>

        <Text style={styles.label}>Note:</Text>
        <Text style={styles.value}>{note}</Text>
      </View>

      <Text style={styles.section}>Pairs</Text>

      {/* STATIC Pairs — можно заменить на реальные позже */}
      <View style={styles.card}>
        <Text style={styles.pair}>John → Maria</Text>
        <Text style={styles.pair}>Maria → John</Text>
        <Text style={styles.pair}>Alex → Dmitri</Text>
        <Text style={styles.pair}>Sofia → Alex</Text>
        <Text style={styles.pair}>Dmitri → Sofia</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f1a20",
    padding: 20,
  },

  /** HEADER **/
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "600",
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#1c2b32",
    padding: 18,
    borderRadius: 12,
    marginBottom: 25,
  },

  label: {
    color: "#ccc",
    fontSize: 16,
    marginTop: 10,
  },

  value: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  section: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  pair: {
    color: "white",
    fontSize: 18,
    marginVertical: 4,
  },
});
