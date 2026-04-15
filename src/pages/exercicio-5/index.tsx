import { useState, useEffect } from "react";

// Define o tipo do usuário
type Usuario = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export default function App() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]); // ← informa o tipo aqui
  const [busca, setBusca] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((dados) => setUsuarios(dados));
  }, []);

  const filtrados = usuarios.filter((u) =>
    u.name.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Buscar..."
        onChange={(e) => setBusca(e.target.value)}
      />

      {filtrados.map((u) => (
        <div key={u.id}>
          <strong>{u.name}</strong>
          <p>{u.email}</p>
          <p>{u.phone}</p>
        </div>
      ))}
    </div>
  );
}