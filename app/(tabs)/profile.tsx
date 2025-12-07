import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Profile() {
  return (
    <View style={styles.container}>
      {/* Header with Back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=45",
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Maria</Text>
        <Text style={styles.email}>maria@example.com</Text>
      </View>

      {/* Menu */}
      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => router.push("/settings")}
      >
        <Ionicons name="settings-outline" size={22} color="white" />
        <Text style={styles.menuText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => router.push("/chat")}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={22} color="white" />
        <Text style={styles.menuText}>Chat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1a20", padding: 20 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    justifyContent: "space-between",
  },
  headerTitle: { color: "white", fontSize: 22, fontWeight: "bold" },

  avatarContainer: { alignItems: "center", marginBottom: 40 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
    marginBottom: 15,
  },
  name: { color: "white", fontSize: 24, fontWeight: "bold" },
  email: { color: "#aaa", fontSize: 16, marginTop: 4 },

  menuItem: {
    padding: 15,
    backgroundColor: "#1d2b33",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  menuText: { color: "white", fontSize: 18, marginLeft: 12 },
});
