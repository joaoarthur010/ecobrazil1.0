import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FavoritesContext } from "../context/FavoritesContext";

export default function ProductScreen({ route, navigation }) {

  const product = route?.params?.product;

  const { addToCart } = useContext(CartContext);
  const { addToFavorites, isFavorite } = useContext(FavoritesContext);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Produto não encontrado</Text>
      </View>
    );
  }

  const favorite = isFavorite(product.id);

  function handleFavorite() {

    addToFavorites(product);

    if (favorite) {
      Alert.alert("Favoritos", "Produto removido dos favoritos");
    } else {
      Alert.alert("Favoritos", "Produto adicionado aos favoritos");
    }

  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Produto</Text>

        <TouchableOpacity onPress={handleFavorite}>
          <Ionicons
            name={favorite ? "heart" : "heart-outline"}
            size={26}
            color="#fff"
          />
        </TouchableOpacity>

      </View>

      {/* IMAGEM */}
      <Image
        source={product.image}
        style={styles.image}
      />

      {/* INFORMAÇÕES */}
      <View style={styles.infoContainer}>

        <Text style={styles.productName}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

      </View>

      {/* BOTÃO */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          addToCart(product);
          navigation.navigate("Main", { screen: "Cart" });
        }}
      >
        <Text style={styles.buttonText}>
          Adicionar ao Carrinho
        </Text>
      </TouchableOpacity>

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
    height: 110,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold"
  },

  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    backgroundColor: "#fff"
  },

  infoContainer: {
    padding: 20
  },

  productName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },

  price: {
    fontSize: 20,
    color: "#2E7D32",
    fontWeight: "bold",
    marginBottom: 15
  },

  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22
  },

  button: {
    backgroundColor: "#2E7D32",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center"
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold"
  }

});