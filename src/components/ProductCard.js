import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product, navigation }) {

  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);

    Alert.alert(
      "Carrinho",
      "Produto adicionado ao carrinho!"
    );
  };

  return (
    <View style={styles.card}>

      <Image
        source={product.image}
        style={styles.image}
      />

      <View style={styles.info}>

        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>
          {product.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Product", { product })}
        >
          <Text style={styles.buttonText}>Detalhes</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        onPress={handleAddToCart}
      >
        <Ionicons name="cart-outline" size={22} color="#2E7D32" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    padding: 10,
    flexDirection: "row",
    alignItems: "center"
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 8
  },

  info: {
    flex: 1,
    marginLeft: 10
  },

  name: {
    fontWeight: "bold"
  },

  price: {
    color: "#2E7D32",
    marginVertical: 5,
    fontWeight: "bold"
  },

  button: {
    backgroundColor: "#2E7D32",
    padding: 6,
    borderRadius: 6,
    alignSelf: "flex-start"
  },

  buttonText: {
    color: "#fff",
    fontSize: 12
  }

});