import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { API_URL } from "../config/api";

interface Paciente {
  _id: string;
  nombre: string;
  especie: string;
  propietario: string;
  telefono: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [loading, setLoading] = useState(true);

  // Traer pacientes
  const fetchPacientes = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/pacientes`);
      const data = await res.json();
      setPacientes(data);
    } catch (error) {
      console.log("ERROR FETCH:", error);
      Alert.alert("Error", "No se pudieron cargar los pacientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPacientes();
  }, []);

  // Eliminar paciente
  const eliminarPaciente = (pacienteId: string, nombre: string) => {
    Alert.alert(
      "Confirmar eliminación",
      `¿Deseas eliminar al paciente "${nombre}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sí, eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              const res = await fetch(
                `${API_URL}/pacientes/${pacienteId}`,
                { method: "DELETE" }
              );

              if (!res.ok) {
                Alert.alert("Error", "No se pudo eliminar el paciente");
                return;
              }

              setPacientes((prev) =>
                prev.filter((p) => p._id !== pacienteId)
              );

              Alert.alert("Éxito", "Paciente eliminado correctamente");
            } catch (error) {
              console.log("ERROR DELETE:", error);
              Alert.alert("Error", "No se pudo eliminar el paciente");
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: Paciente }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text>Especie: {item.especie}</Text>
        <Text>Propietario: {item.propietario}</Text>
        <Text>Teléfono: {item.telefono}</Text>
      </View>

      <TouchableOpacity
        style={styles.botonEliminar}
        onPress={() => eliminarPaciente(item._id, item.nombre)}
      >
        <Text style={styles.botonTexto}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Dashboard Veterinaria</Text>

      {/* BOTÓN AGREGAR */}
      <TouchableOpacity
        style={styles.botonAgregar}
        onPress={() => router.push("/nuevo-paciente")}
      >
        <Text style={styles.botonTexto}>➕ Agregar Paciente</Text>
      
      </TouchableOpacity>

{/* BOTÓN citas */}
<TouchableOpacity
  style={styles.botonAgregar}
  onPress={() => router.push("/citas")}
>
  <Text style={styles.botonTexto}>📅 Ver Citas</Text>
</TouchableOpacity>




      {/* 🔴 BOTÓN CERRAR SESIÓN */}
      <TouchableOpacity
        style={styles.botonLogout}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.botonTexto}>🚪 Cerrar Sesión</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#0a84ff" />
      ) : pacientes.length === 0 ? (
        <Text style={{ marginTop: 20, textAlign: "center" }}>
          No hay pacientes registrados
        </Text>
      ) : (
        <FlatList
          data={pacientes}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6f8",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#0a84ff",
  },
  botonAgregar: {
    backgroundColor: "#0a84ff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  botonLogout: {
    backgroundColor: "#ff9500",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  botonTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  botonEliminar: {
    backgroundColor: "#ff3b30",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: "center",
  },
});