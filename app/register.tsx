import { View, TextInput, Button, Alert, Text } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { API_URL } from "../config/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Debe llenar todos los campos");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      console.log("RESPUESTA DEL BACKEND:", data);

      if (res.ok) {
        Alert.alert("¡Éxito!", "Usuario creado correctamente");
        router.replace("/"); // vuelve al login
      } else {
        Alert.alert("Error", data.error || "Algo salió mal");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "No conecta con backend");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#f0f4f8",
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#2d3748" }}>
        VetMovil Registro
      </Text>

      <TextInput
        style={{
          width: "100%",
          padding: 12,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          marginBottom: 12,
          backgroundColor: "#fff",
        }}
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={{
          width: "100%",
          padding: 12,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          marginBottom: 20,
          backgroundColor: "#fff",
        }}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Registrar" color="#4f46e5" onPress={handleRegister} />
      <Text style={{ marginTop: 20, color: "#4f46e5", fontWeight: "bold" }} onPress={() => router.replace("/")}>
        ¿Ya tienes cuenta? Inicia sesión
      </Text>
    </View>
  );
}
