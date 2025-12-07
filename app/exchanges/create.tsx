import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useState } from "react";

export default function CreateExchange() {
  // 💚 правильное получение данных
  const { participants } = useLocalSearchParams();

  const people =
    participants ? JSON.parse(participants as string) : [];

  const [date, setDate] = useState("");
  const [budget, setBudget] = useState("");
  const [note, setNote] = useState("");

  const submit = () => {
    router.push({
      pathname: "/exchanges/result",
      params: {
        participants, // передаём строку JSON как есть
        date,
        budget,
        note,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exchange Details</Text>

      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        placeholderTextColor="#736969ff"
        value={date}
        onChangeText={setDate}
      />

      <TextInput
        style={styles.input}
        placeholder="Budget"
        placeholderTextColor="#777"
        value={budget}
        onChangeText={setBudget}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Note"
        placeholderTextColor="#777"
        value={note}
        onChangeText={setNote}
        multiline
      />

      <TouchableOpacity style={styles.btn} onPress={submit}>
        <Text style={styles.btnText}>Create Exchange</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0f1a20" },
  title: { fontSize: 26, color: "white", marginBottom: 20 },
  input: {
    backgroundColor: "#1c2b32",
    padding: 12,
    borderRadius: 10,
    color: "white",
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#2ab885",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  btnText: { color: "white", fontSize: 18, textAlign: "center" },
});
