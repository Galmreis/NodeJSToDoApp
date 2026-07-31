import express from "express";


interface Todo {
  id: number;
  text: string;
  done: boolean;
}


let todos: Todo[] = [
  { id: 1, text: "Fazer algum projeto.", done: false },
  {id:2, text: "Coloque mais coisas na lista...", done: false},
  {id:3, text: "...Clicando em adicionar!", done: false},
];
let nextId = 3;


const app = express();
app.use(express.json()); 


app.get("/api/todos", (_req, res) => {
  res.json(todos);
});


app.post("/api/todos", (req, res) => {
  const text: string = req.body.text;
  if (!text) {
    res.status(400).json({ error: "Escreva algo por favor." });
    return;
  }
  const todo: Todo = { id: nextId++, text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});


app.patch("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    res.status(404).json({ error: "Erro 404! Não foi encontrado!" });
    return;
  }
  todo.done = !todo.done;
  res.json(todo);
});


app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter((t) => t.id !== id);
  res.status(204).end();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
