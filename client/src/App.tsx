import { useState, useEffect } from "react";
import "./App.css";


interface Todo {
  id: number;
  text: string;
  done: boolean;
}

function App() {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");


  async function loadTodos() {
    const res = await fetch("/api/todos");
    setTodos(await res.json());
  }

 
  useEffect(() => {
    loadTodos();
  }, []);

  async function addTodo() {
    if (!text.trim()) return;
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    setText(""); 
    loadTodos(); 
  }

  async function toggleTodo(id: number) {
    await fetch(`/api/todos/${id}`, { method: "PATCH" });
    loadTodos();
  }

  async function deleteTodo(id: number) {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    loadTodos();
  }

  
  return (
    <div className="app">
      <h1>Minha lista de afazeres:</h1>

      <div className="add-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="O que precisa ser feito?"
        />
        <button onClick={addTodo}>Adicionar</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label className={todo.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              {todo.text}
            </label>
            <button onClick={() => deleteTodo(todo.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
