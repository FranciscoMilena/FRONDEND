import React, { useEffect, useState } from "react";
import axios from "axios";

// Vista: listado de personas, solo si login/cookie OK
export default function PersonasList({ token }) {
  const [personas, setPersonas] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5225/api/Personas", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setPersonas(res.data))
    .catch(() => alert("Token inválido o expirado"));
  }, [token]);

  return (
    <div>
      <h2>Personas registradas</h2>
      <ul>
        {personas.map(p => (
          <li key={p.idPersona}>{p.nombre} {p.apellido}</li>
        ))}
      </ul>
    </div>
  );
}