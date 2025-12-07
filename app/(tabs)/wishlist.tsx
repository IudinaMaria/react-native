import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Wishlist() {
  const [item, setItem] = useState("");
  const [list, setList] = useState<
    { id: string; text: string; done: boolean }[]
  >([]);

  const addItem = () => {
    if (!item.trim()) return;
    setList([...list, { id: Date.now().toString(), text: item.trim(), done: false }]);
    setItem("");
  };

  const toggleDone = (id: string) => {
    setList(list.map((l) => (l.id === id ? { ...l, done: !l.done } : l)));
  };

  const deleteItem = (id: string) => {
    setList(list.filter((l) => l.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎁 Wishlist</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="New wish..."
          placeholderTextColor="#777"
          value={item}
          onChangeText={setItem}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addItem}>
          <Ionicons name="add" size={26} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity onPress={() => toggleDone(item.id)}>
              <Ionicons
                name={item.done ? "checkbox-outline" : "square-outline"}
                size={24}
                color="#2ab885"
              />
            </TouchableOpacity>

            <Text style={[styles.text, item.done && styles.done]}>
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Ionicons name="trash-outline" size={24} color="#d9534f" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1a20", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", color: "white", marginBottom: 20 },

  inputRow: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: "#1d2b33",
    padding: 12,
    borderRadius: 10,
    color: "white",
  },
  addBtn: {
    width: 50,
    backgroundColor: "#2ab885",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },

  item: {
    backgroundColor: "#1d2b33",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  text: { flex: 1, color: "white", fontSize: 16, marginLeft: 10 },
  done: { textDecorationLine: "line-through", color: "#888" },
});
