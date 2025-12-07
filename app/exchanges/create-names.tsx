import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function CreateNames() {
  const [names, setNames] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addName = () => {
    if (input.trim() === "") return;
    setNames([...names, input.trim()]);
    setInput("");
  };

  const handleNext = () => {
    if (names.length < 2) {
      alert("Add at least 2 participants");
      return;
    }

    // ПЕРЕХОД НА ЭКРАН create.tsx
    router.push({
      pathname: "/exchanges/create",
      params: {
        participants: JSON.stringify(names),
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Participants</Text>

      <View style={styles.row}>
        <TextInput
          placeholder="Enter name"
          placeholderTextColor="#888"
          style={styles.input}
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addName}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      {names.map((n, i) => (
        <Text key={i} style={styles.nameItem}>• {n}</Text>
      ))}

      <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
        <Text style={styles.nextBtnText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1a20", padding: 20 },
  title: { color: "white", fontSize: 28, fontWeight: "700", marginBottom: 20 },
  input: {
    backgroundColor: "#1c2b32",
    color: "white",
    flex: 1,
    padding: 12,
    borderRadius: 10,
  },
  row: { flexDirection: "row", marginBottom: 15 },
  addBtn: {
    marginLeft: 10,
    backgroundColor: "#2ab885",
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: { fontSize: 22, fontWeight: "800", color: "#000" },
  nameItem: { color: "white", fontSize: 18, marginVertical: 4 },
  nextBtn: {
    marginTop: 25,
    backgroundColor: "#2ab885",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  nextBtnText: { fontSize: 18, color: "black", fontWeight: "700" },
});
