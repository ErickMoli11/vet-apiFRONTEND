"use client";
import { useState } from "react";

export default function Citas() {
  const [form, setForm] = useState({
    mascota: "",
    dueno: "",
    fecha: "",
    motivo: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("https://vet-api-kb21.onrender.com/api/citas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("cita guardada en mongo 🔥");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Mascota" onChange={e=>setForm({...form,mascota:e.target.value})}/>
      <input placeholder="Dueño" onChange={e=>setForm({...form,dueno:e.target.value})}/>
      <input placeholder="Fecha" onChange={e=>setForm({...form,fecha:e.target.value})}/>
      <input placeholder="Motivo" onChange={e=>setForm({...form,motivo:e.target.value})}/>
      <button type="submit">Guardar cita</button>
    </form>
  );
}
