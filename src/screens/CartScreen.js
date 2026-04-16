import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Ionicons } from "@expo/vector-icons";

export default function CartScreen({ navigation }) {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    total
  } = useContext(CartContext);

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Seu Carrinho</Text>

      <FlatList
        data={cart}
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

              <View style={styles.controls}>

                <TouchableOpacity
                  onPress={() => decreaseQuantity(item.id)}
                >
                  <Ionicons name="remove-circle" size={26} color="#2E7D32" />
                </TouchableOpacity>

                <Text style={styles.quantity}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  onPress={() => increaseQuantity(item.id)}
                >
                  <Ionicons name="add-circle" size={26} color="#2E7D32" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.delete}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Ionicons name="trash" size={22} color="red" />
                </TouchableOpacity>

              </View>

            </View>

          </View>

        )}
      />

      <View style={styles.footer}>

        <View style={styles.totalRow}>

          <Text style={styles.totalLabel}>
            Total:
          </Text>

          <Text style={styles.totalValue}>
            {total.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL"
            })}
          </Text>

        </View>

        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={styles.checkoutText}>
            Ir para Checkout
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={clearCart}
        >
          <Text style={styles.clearText}>
            Limpar Carrinho
          </Text>
        </TouchableOpacity>

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F7F4",
    paddingHorizontal: 20,
    paddingTop: 60
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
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
    marginRight: 10
  },

  info: {
    flex: 1
  },

  name: {
    fontWeight: "bold",
    fontSize: 16
  },

  price: {
    color: "#2E7D32",
    fontWeight: "bold",
    marginVertical: 5
  },

  controls: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5
  },

  quantity: {
    marginHorizontal: 10,
    fontSize: 16
  },

  delete: {
    marginLeft: 20
  },

  footer: {
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingTop: 20,
    marginTop: 10
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15
  },

  totalLabel: {
    fontSize: 20,
    fontWeight: "bold"
  },

  totalValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32"
  },

  checkoutButton: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  clearButton: {
    backgroundColor: "#d32f2f",
    padding: 14,
    borderRadius: 10,
    alignItems: "center"
  },

  clearText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  }

});