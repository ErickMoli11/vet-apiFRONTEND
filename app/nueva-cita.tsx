import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  FlatList,
  Platform,
  TextInput,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { API_URL } from "../config/api";

interface Paciente {
  _id: string;
  nombre: string;
}

export default function NuevaCita() {
  const router = useRouter();

  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [pacienteSeleccionado, setPacienteSeleccionado] =
    useState<Paciente | null>(null);

  const [fecha, setFecha] = useState(new Date());
  const [hora, setHora] = useState(new Date());

  const [mostrarFecha, setMostrarFecha] = useState(false);
  const [mostrarHora, setMostrarHora] = useState(false);

  const [motivo, setMotivo] = useState("");

  // Obtener pacientes
  useEffect(() => {
    const fetchPacientes = async () => {
      try {
        const res = await fetch(`${API_URL}/pacientes`);
        const data = await res.json();
        setPacientes(data);
      } catch {
        Alert.alert("Error", "No se pudieron cargar los pacientes");
      }
    };

    fetchPacientes();
  }, []);

  const formatearFecha = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const formatearHora = (date: Date) => {
    return date.toTimeString().slice(0, 5);
  };

  const guardarCita = async () => {
    if (!pacienteSeleccionado) {
      Alert.alert("Error", "Selecciona un paciente");
      return;
    }

    if (!motivo.trim()) {
      Alert.alert("Error", "Ingresa el motivo de la cita");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/citas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pacienteId: pacienteSeleccionado._id,
          nombrePaciente: pacienteSeleccionado.nombre,
          fecha: formatearFecha(fecha),
          hora: formatearHora(hora),
          motivo,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.error || "No se pudo guardar la cita");
        return;
      }

      Alert.alert("Éxito", "Cita creada correctamente");
      router.replace("/citas");
    } catch {
      Alert.alert("Error", "No conecta con backend");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Nueva Cita</Text>

      <Text style={{ marginBottom: 5 }}>Selecciona Paciente:</Text>

      <FlatList
        data={pacientes}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.pacienteItem,
              pacienteSeleccionado?._id === item._id && styles.seleccionado,
            ]}
            onPress={() => setPacienteSeleccionado(item)}
          >
            <Text
              style={{
                color:
                  pacienteSeleccionado?._id === item._id
                    ? "#fff"
                    : "#000",
              }}
            >
              {item.nombre}
            </Text>
          </TouchableOpacity>
        )}
        style={{ maxHeight: 150, marginBottom: 15 }}
      />

      <TextInput
        style={styles.input}
        placeholder="Motivo de la cita"
        value={motivo}
        onChangeText={setMotivo}
      />

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() => setMostrarFecha(true)}
      >
        <Text>📅 Fecha: {formatearFecha(fecha)}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() => setMostrarHora(true)}
      >
        <Text>⏰ Hora: {formatearHora(hora)}</Text>
      </TouchableOpacity>

      {mostrarFecha && (
        <DateTimePicker
          value={fecha}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setMostrarFecha(Platform.OS === "ios");
            if (selectedDate) setFecha(selectedDate);
          }}
        />
      )}

      {mostrarHora && (
        <DateTimePicker
          value={hora}
          mode="time"
          display="default"
          onChange={(event, selectedDate) => {
            setMostrarHora(Platform.OS === "ios");
            if (selectedDate) setHora(selectedDate);
          }}
        />
      )}

      <TouchableOpacity style={styles.boton} onPress={guardarCita}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Guardar Cita
        </Text>
      </TouchableOpacity>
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
  pacienteItem: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#eee",
    marginBottom: 5,
  },
  seleccionado: {
    backgroundColor: "#0a84ff",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  botonSecundario: {
    padding: 12,
    backgroundColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
  },
  boton: {
    backgroundColor: "#0a84ff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
});