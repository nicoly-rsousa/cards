import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [historico, setHistorico] = useState<string[]>([]);

  function incrementar() {
    setCount(count + 1);
    setHistorico([...historico, `Incrementou → ${count + 1}`]);
  }

  function decrementar() {
    setCount(count - 1);
    setHistorico([...historico, `Decrementou → ${count - 1}`]);
  }

  function resetar() {
    setCount(0);
    setHistorico([...historico, `Resetou → 0`]);
  }

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Counter: {count}</h1>

      <button onClick={incrementar}>+ Incrementar</button>
      <button onClick={decrementar} style={{ margin: "0 8px" }}>- Decrementar</button>
      <button onClick={resetar}>Resetar</button>

      <h2 style={{ marginTop: "32px" }}>Histórico</h2>
      <ul>
        {historico.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}