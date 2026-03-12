import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Usuário mockado
  const mockUser = {
    email: "admin@ecobrazil.com",
    password: "123456"
  };

  function handleLogin() {

    if (!email || !password) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Erro", "Digite um email válido");
      return;
    }

    // Validação do usuário mockado
    if (email === mockUser.email && password === mockUser.password) {
      navigation.navigate("Main");
    } else {
      Alert.alert("Erro", "Email ou senha incorretos");
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Eco Brazil</Text>
      <Text style={styles.subtitle}>Loja sustentável</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        accessibilityLabel="Campo para inserir o email"
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        accessibilityLabel="Campo para inserir a senha"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        accessibilityRole="button"
        accessibilityLabel="Botão para entrar no aplicativo"
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        accessibilityRole="button"
      >
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 30,
    backgroundColor: "#F4F7F4"
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2E7D32"
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 40,
    color: "#555"
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd"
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
  },

  link: {
    marginTop: 20,
    textAlign: "center",
    color: "#2E7D32",
    fontWeight: "600"
  }

});