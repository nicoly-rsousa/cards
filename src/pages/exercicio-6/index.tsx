import { useState, useEffect } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((r) => r.json())
      .then(setPosts);
  }, []);

  const filtrados = posts.filter((p) =>
    p.title.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Buscador de Posts</h1>

      <input
        placeholder="Buscar por título..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ width: "100%", padding: "0.6rem", fontSize: "1rem", marginBottom: "1rem" }}
      />

      <p style={{ color: "#888", marginBottom: "1rem" }}>{filtrados.length} resultado(s)</p>

      {filtrados.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: "0.75rem 1rem", marginBottom: "0.75rem" }}>
          <strong>{p.title}</strong>
          <p style={{ color: "#666", marginTop: 4 }}>{p.body}</p>
        </div>
      ))}

      {filtrados.length === 0 && <p>Nenhum resultado encontrado.</p>}
    </div>
  );
}