import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { Ionicons } from "@expo/vector-icons";

export default function FavoritesScreen() {

  const { favorites, removeFromFavorites } = useContext(FavoritesContext);

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.title}>Seus Favoritos</Text>
        <Text style={styles.emptyText}>
          Nenhum produto favoritado ainda.
        </Text>
      </View>
    );
  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Seus Favoritos</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Image
              source={item.image}
              style={styles.image}
            />

            <View style={styles.info}>

              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                {Number(item.price).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL"
                })}
              </Text>

            </View>

            <TouchableOpacity
              onPress={() => removeFromFavorites(item.id)}
            >
              <Ionicons name="heart" size={26} color="red" />
            </TouchableOpacity>

          </View>

        )}
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F7F4",
    paddingTop: 60,
    paddingHorizontal: 20
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7F4"
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  emptyText: {
    fontSize: 16,
    color: "#666"
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center"
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12
  },

  info: {
    flex: 1
  },

  name: {
    fontSize: 16,
    fontWeight: "bold"
  },

  price: {
    marginTop: 5,
    color: "#2E7D32",
    fontWeight: "bold"
  }

});