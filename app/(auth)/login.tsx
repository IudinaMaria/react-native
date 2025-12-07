import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Login() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 🎄</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.replace("/(tabs)/home")}
      >
        <Text style={styles.btnText}>Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.link}
        onPress={() => router.push("/(auth)/register")}
      >
        <Text style={styles.linkText}>Create account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0f1a20" },
  title: { fontSize: 32, color: "white", marginBottom: 40 },
  btn: { backgroundColor: "#2ab885", padding: 15, borderRadius: 12, width: 250 },
  btnText: { color: "white", fontSize: 18, textAlign: "center" },
  link: { marginTop: 20 },
  linkText: { color: "#3ddc9d" }
});
