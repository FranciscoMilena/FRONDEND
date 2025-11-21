import React, { useState } from "react";
import LoginForm from "./LoginForm";
import PersonasList from "./PersonasList";
import "./App.css";
import "./App.jsx";

function App() {
  const [token, setToken] = useState("");

  return (
    <div style={{maxWidth: 400, margin: "40px auto"}}>
      <h1>Academia – Panel</h1>
      {token ? (
        <PersonasList token={token} />
      ) : (
        <LoginForm onLogin={setToken} />
      )}
    </div>
  );
}

export default App;