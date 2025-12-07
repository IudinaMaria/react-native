import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  const mockUser = {
    name: "Maria",
    avatar: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  };

  const mockExchange = {
    name: "Friends Secret Santa",
    date: "2025-12-24",
    budget: 50,
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
          <View>
            <Text style={styles.userName}>{mockUser.name}</Text>
            <Text style={styles.userSubtitle}>Welcome back! 🎄</Text>
          </View>
        </View>

        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={() => router.push("/settings")}>
            <Ionicons name="settings-outline" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginLeft: 15 }}
            onPress={() => router.push("/chat")}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={28}
              color="white"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* WISHLIST BUTTON */}
      <TouchableOpacity
        style={styles.wishlistBtn}
        onPress={() => router.push("/(tabs)/wishlist")}
      >
        <Ionicons name="add-circle-outline" size={22} color="#fff" />
        <Text style={styles.wishlistBtnText}>Add wishlist item</Text>
      </TouchableOpacity>

      {/* ACTIVE SECRET SANTA */}
      <Text style={styles.sectionTitle}>Your Exchange</Text>

      <View style={styles.exchangeCard}>
        <Text style={styles.exchangeName}>{mockExchange.name}</Text>

        <Text style={styles.exchangeInfo}>
          🎄 Date: <Text style={styles.value}>{mockExchange.date}</Text>
        </Text>

        <Text style={styles.exchangeInfo}>
          💰 Budget:{" "}
          <Text style={styles.value}>{mockExchange.budget} €</Text>
        </Text>

        <TouchableOpacity
          style={styles.viewBtn}
          onPress={() =>
            router.push({
              pathname: "/exchanges/result",
              params: {
                name: "Friends Secret Santa",
                date: "2025-12-24",
                budget: "50",
                note: "—",
              },
            })
          }
        >
          <Text style={styles.viewBtnText}>View Exchange</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f1a20",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 15,
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  userSubtitle: {
    color: "#ccc",
    fontSize: 14,
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
  },
  wishlistBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#1c2b32",
    borderRadius: 10,
    marginBottom: 25,
  },
  wishlistBtnText: {
    color: "white",
    fontSize: 16,
    marginLeft: 8,
  },
  sectionTitle: {
    color: "white",
    fontSize: 20,
    marginBottom: 10,
    fontWeight: "600",
  },
  exchangeCard: {
    backgroundColor: "#1c2b32",
    padding: 18,
    borderRadius: 12,
  },
  exchangeName: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  exchangeInfo: {
    color: "#ccc",
    fontSize: 16,
    marginTop: 5,
  },
  value: {
    color: "white",
    fontWeight: "600",
  },
  viewBtn: {
    marginTop: 20,
    backgroundColor: "#2ab885",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  viewBtnText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
  },
});
