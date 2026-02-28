import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { API_URL } from "../config/api";

interface Cita {
  _id: string;
  nombrePaciente: string;
  fecha: string;
  hora: string;
  motivo: string;
}

export default function Citas() {
  const router = useRouter();
  const [citas, setCitas] = useState<Cita[]>([]);
  const [fechaFiltro, setFechaFiltro] = useState("");

  const fetchCitas = async () => {
    try {
      const res = await fetch(`${API_URL}/citas`);
      const data = await res.json();
      setCitas(data);
    } catch {
      Alert.alert("Error", "No se pudieron cargar las citas");
    }
  };

  useEffect(() => {
    fetchCitas();
  }, []);

  const eliminarCita = (id: string) => {
    Alert.alert("Confirmar", "¿Eliminar esta cita?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          await fetch(`${API_URL}/citas/${id}`, {
            method: "DELETE",
          });

          setCitas((prev) => prev.filter((c) => c._id !== id));
        },
      },
    ]);
  };

  const citasFiltradas = fechaFiltro
    ? citas.filter((c) => c.fecha === fechaFiltro)
    : citas;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Citas Agendadas</Text>

      <TextInput
        style={styles.input}
        placeholder="Filtrar por fecha (YYYY-MM-DD)"
        value={fechaFiltro}
        onChangeText={setFechaFiltro}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={() => router.push("/nueva-cita")}
      >
        <Text style={styles.botonTexto}>➕ Nueva Cita</Text>
      </TouchableOpacity>

      <FlatList
        data={citasFiltradas}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nombre}>{item.nombrePaciente}</Text>
            <Text>📅 {item.fecha}</Text>
            <Text>⏰ {item.hora}</Text>
            <Text>📝 {item.motivo}</Text>

            <TouchableOpacity
              style={styles.botonEliminar}
              onPress={() => eliminarCita(item._id)}
            >
              <Text style={{ color: "#fff" }}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f6f8" },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#0a84ff",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  boton: {
    backgroundColor: "#0a84ff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  botonTexto: { color: "#fff", fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  nombre: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  botonEliminar: {
    marginTop: 10,
    backgroundColor: "#ff3b30",
    padding: 8,
    borderRadius: 6,
    alignItems: "center",
  },
});