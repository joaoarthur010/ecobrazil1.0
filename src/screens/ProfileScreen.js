import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function ProfileScreen({ navigation }) {

  const [image, setImage] = useState(null);

  function handleLogout() {
    navigation.replace("Login");
  }

  useEffect(() => {
    loadImage();
  }, []);

  async function loadImage() {
    const savedImage = await AsyncStorage.getItem("profile_image");
    if (savedImage) {
      setImage(savedImage);
    }
  }

  async function pickImage() {

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permissão para acessar a galeria é necessária!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1]
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);

      await AsyncStorage.setItem("profile_image", uri);
    }
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>

        <TouchableOpacity onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatar} />
          ) : (
            <Ionicons name="person-circle" size={100} color="#fff" />
          )}
        </TouchableOpacity>

        <Text style={styles.name}>João Arthur</Text>
        <Text style={styles.email}>admin@ecobrazil.com</Text>

        <Text style={{ color: "#C8E6C9", marginTop: 5 }}>
          Toque na foto para alterar
        </Text>

      </View>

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

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10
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