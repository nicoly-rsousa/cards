import { useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: isDark ? "black" : "white",
      color: isDark ? "white" : "black",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <h1>Tema: {isDark ? "Dark" : "Light"}</h1>

      <button onClick={() => setIsDark(!isDark)}>
        Alternar tema
      </button>
    </div>
  );
}