import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert } from "react-native";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { CartContext } from "../context/CartContext";
import { Ionicons } from "@expo/vector-icons";

export default function FavoritesScreen() {

  const { favorites, removeFromFavorites } = useContext(FavoritesContext);
  const { cart, addToCart } = useContext(CartContext);

  function handleAddAll() {

    if (favorites.length === 0) {
      Alert.alert("Favoritos", "Nenhum produto para adicionar");
      return;
    }

    Alert.alert(
      "Adicionar tudo?",
      "Deseja adicionar todos os favoritos ao carrinho?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sim",
          onPress: () => {

            let added = 0;

            favorites.forEach(product => {

              const exists = cart.some(item => item.id === product.id);

              if (!exists) {
                addToCart(product);
                added++;
              }

            });

            favorites.forEach(item => removeFromFavorites(item.id));

            Alert.alert(
              "Carrinho",
              `${added} produto(s) adicionados ao carrinho!`
            );

          }
        }
      ]
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Seus Favoritos</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum produto favoritado ainda.</Text>
        }
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Image
              source={item.image}
              style={styles.image}
            />

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>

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
              <Ionicons name="trash" size={22} color="red" />
            </TouchableOpacity>

          </View>

        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddAll}
      >
        <Text style={styles.buttonText}>
          Adicionar tudo ao carrinho
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4F7F4"
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15
  },

  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#777"
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center"
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10
  },

  info: {
    flex: 1
  },

  name: {
    fontWeight: "bold"
  },

  price: {
    color: "#2E7D32",
    marginTop: 5
  },

  button: {
    backgroundColor: "#2E7D32",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  }

});