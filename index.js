const express = require("express");
const app = express();

app.use(express.json());

let todos = [];

// Test route
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

app.get("/add", (req, res) => {
  const newTodo = {
    id: Date.now(),
    text: "My first todo"
  };
  todos.push(newTodo);
  res.json(newTodo);
});

// Add todo
app.post("/todos", (req, res) => {
  const newTodo = {
    id: Date.now(),
    text: req.body.text
  };
  todos.push(newTodo);
  res.json(newTodo);
});

// Delete todo
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
