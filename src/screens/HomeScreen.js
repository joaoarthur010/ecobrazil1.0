import { View, Text, TextInput, Image, FlatList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import logo from "../../assets/ecobrazil-branca.png";
import { useState } from "react";

export default function HomeScreen({ navigation }) {

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Image
          source={logo}
          style={styles.logo}
        />

      </View>

      {/* BUSCA */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput
          placeholder="Buscar produtos..."
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* BANNER */}
      <Image
        source={require("../../assets/bannereco.png")}
        style={styles.banner}
      />

      {/* TITULO */}
      <Text style={styles.sectionTitle}>Produtos Sustentáveis</Text>

      {/* LISTA DE PRODUTOS */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} navigation={navigation} />
        )}
        showsVerticalScrollIndicator={false}
      />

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
    height: 130,
    alignItems: "center",
    justifyContent: "center"
  },

  logo: {
    width: 100,
    height: 60,
    resizeMode: "contain"
  },

  searchBox: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 15,
    padding: 12,
    borderRadius: 10,
    alignItems: "center"
  },

  searchInput: {
    marginLeft: 10,
    flex: 1
  },

  banner: {
    width: "90%",
    height: 200,
    alignSelf: "center",
    borderRadius: 12,
    marginBottom: 15
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 10
  }

});