import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen({ navigation }) {

  function handleLogout() {
    navigation.replace("Login");
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="person-circle" size={100} color="#fff" />
        <Text style={styles.name}>João Arthur</Text>
        <Text style={styles.email}>admin@ecobrazil.com</Text>
      </View>

      {/* MENU */}
      <View style={styles.menu}>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate("Favorites")}
        >
          <Ionicons name="heart-outline" size={22} color="#2E7D32" />
          <Text style={styles.menuText}>Meus Favoritos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate("Cart")}
        >
          <Ionicons name="cart-outline" size={22} color="#2E7D32" />
          <Text style={styles.menuText}>Meu Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={22} color="red" />
          <Text style={[styles.menuText, { color: "red" }]}>Sair</Text>
        </TouchableOpacity>

      </View>

    </View>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F7F4"
  },

  header: {
    backgroundColor: "#2E7D32",
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 40
  },

  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10
  },

  email: {
    color: "#E0E0E0",
    fontSize: 14
  },

  menu: {
    padding: 20
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12
  },

  menuText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "500"
  }

});