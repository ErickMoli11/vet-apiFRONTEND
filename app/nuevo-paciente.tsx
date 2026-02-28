// app/nuevo-paciente.tsx
import { useState } from "react";
import { View, TextInput, Button, Alert, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { API_URL } from "../config/api";

export default function NuevoPaciente() {
  const router = useRouter();

  const [nombreMascota, setNombreMascota] = useState("");
  const [especie, setEspecie] = useState("");
  const [propietario, setPropietario] = useState("");
  const [telefono, setTelefono] = useState("");

  // Función que guarda el paciente en Mongo Atlas
  const guardarPaciente = async () => {
    // Validación simple
    if (!nombreMascota || !especie || !propietario || !telefono) {
      Alert.alert("❌ Todos los campos son obligatorios");
      return;
    }

    try {
      console.log("INTENTANDO GUARDAR PACIENTE...");

      const res = await fetch(`${API_URL}/pacientes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: nombreMascota, // 🔹 debe coincidir con tu schema
          especie,
          propietario,
          telefono,
        }),
      });

      const data = await res.json();
      console.log("RESPUESTA BACKEND:", data);

      if (!res.ok) {
        Alert.alert("❌ Error guardando paciente");
        return;
      }

      Alert.alert("✅ Paciente guardado con éxito");
      // Redirige al dashboard
      router.replace("/dashboard");

      // Limpiar campos
      setNombreMascota("");
      setEspecie("");
      setPropietario("");
      setTelefono("");
    } catch (error) {
      console.log("ERROR FETCH:", error);
      Alert.alert("❌ No se pudo conectar al backend");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nombre de la mascota"
        value={nombreMascota}
        onChangeText={setNombreMascota}
        style={styles.input}
      />
      <TextInput
        placeholder="Especie"
        value={especie}
        onChangeText={setEspecie}
        style={styles.input}
      />
      <TextInput
        placeholder="Nombre del propietario"
        value={propietario}
        onChangeText={setPropietario}
        style={styles.input}
      />
      <TextInput
        placeholder="Teléfono"
        value={telefono}
        onChangeText={setTelefono}
        style={styles.input}
        keyboardType="phone-pad"
      />
      <Button title="Guardar Paciente" onPress={guardarPaciente} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f4f6f8",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});
