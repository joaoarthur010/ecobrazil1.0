import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useContext, useEffect, useState } from "react";
import * as Location from "expo-location";
import { CartContext } from "../context/CartContext";

export default function CheckoutScreen({ navigation }) {

  const { cart, total, clearCart } = useContext(CartContext);

  const [address, setAddress] = useState("Carregando localização...");

  useEffect(() => {
    getLocation();
  }, []);

  async function getLocation() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setAddress("Permissão negada");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const geocode = await Location.reverseGeocodeAsync(location.coords);

      if (geocode.length > 0) {
        const place = geocode[0];

        const fullAddress = `
${place.street || ""}
${place.name || ""} - ${place.city || ""}
${place.region || ""}
        `;

        setAddress(fullAddress);
      }

    } catch (error) {
      setAddress("Erro ao obter localização");
    }
  }

  function handleFinish() {
    Alert.alert("Pedido finalizado!", "Compra realizada com sucesso!");
    clearCart();
    navigation.navigate("Main");
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Checkout</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Endereço de entrega:</Text>
        <Text style={styles.value}>{address}</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.label}>Resumo do pedido:</Text>

        {cart.map(item => (
          <Text key={item.id}>
            {item.name} x{item.quantity}
          </Text>
        ))}

        <Text style={styles.total}>
          Total: R$ {total.toFixed(2).replace(".", ",")}
        </Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.label}>Forma de pagamento:</Text>
        <Text>Cartão de crédito (simulado)</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleFinish}>
        <Text style={styles.buttonText}>Finalizar Compra</Text>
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  box: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15
  },

  label: {
    fontWeight: "bold",
    marginBottom: 5
  },

  value: {
    color: "#555"
  },

  total: {
    marginTop: 10,
    fontWeight: "bold",
    color: "#2E7D32"
  },

  button: {
    backgroundColor: "#2E7D32",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  }

});