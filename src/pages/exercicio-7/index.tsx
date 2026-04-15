import { useState } from "react";

type Todo = {
  id: number;
  texto: string;
  feito: boolean;
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  function adicionar() {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), texto: input, feito: false }]);
    setInput("");
  }

  function toggleFeito(id: number) {
    setTodos(todos.map((t) => t.id === id ? { ...t, feito: !t.feito } : t));
  }

  function deletar(id: number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-black rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
          placeholder="Nova tarefa..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && adicionar()}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
          onClick={adicionar}
        >
          Adicionar
        </button>
      </div>

      {/* Lista */}
      {todos.length === 0 && (
        <p className="text-gray-400 text-sm text-center">Nenhuma tarefa ainda.</p>
      )}

      {todos.map((t) => (
        <div key={t.id} className="flex items-center gap-3 p-3 border rounded-lg mb-2">
          <input
            type="checkbox"
            checked={t.feito}
            onChange={() => toggleFeito(t.id)}
            className="w-4 h-4 cursor-pointer"
          />
          <span className={`flex-1 text-sm ${t.feito ? "line-through text-gray-400" : ""}`}>
            {t.texto}
          </span>
          <button
            className="text-red-400 hover:text-red-600 text-sm"
            onClick={() => deletar(t.id)}
          >
            Excluir
          </button>
        </div>
      ))}

      {/* Contador */}
      {todos.length > 0 && (
        <p className="text-xs text-gray-400 mt-4 text-right">
          {todos.filter((t) => t.feito).length}/{todos.length} concluídas
        </p>
      )}
    </div>
  );
}