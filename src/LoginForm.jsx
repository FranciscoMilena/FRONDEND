import React, { useState } from "react";
import axios from "axios";

// Vista: formulario de login
export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5225/api/Auth/login", { email, password });
      onLogin(res.data.token);
      alert("Login exitoso!");
    } catch {
      alert("Credenciales inválidas");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column", gap:"10px"}}>
      <input placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}