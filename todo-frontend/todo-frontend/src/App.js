import { useEffect, useState } from "react";
import {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo
} from "./api";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [duedate, setDuedate] = useState("");

  // READ (GET)
  const fetchTodos = () => {
    getTodos().then(res => setTodos(res.data));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

const formatDate = (date) => {
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

  // CREATE (POST)
  const handleAdd = () => {
    const newTodo = {
      name,
      description,
      duedate:formatDate(duedate),
      active: true
    };

    addTodo(newTodo).then(() => {
      fetchTodos();
      setName("");
      setDescription("");
      setDuedate("");
    });
  };

  // UPDATE (PUT)
  const handleToggle = (todo) => {
    const updated = { ...todo, active: !todo.active };
    console.log(updated)
    updateTodo(todo.id, updated).then(fetchTodos);
  };

  // DELETE
  const handleDelete = (id) => {
    deleteTodo(id).then(fetchTodos);
  };

 

  return (
    <div className="app">
      <h1>Todo CRUD App</h1>

      <div className="form">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="date"
          placeholder="Due Date"
          value={duedate}
          onChange={(e) => setDuedate(e.target.value)}
        />
        <button onClick={handleAdd}>Add Todo</button>
      </div>

      {todos.map(todo => (
        <div key={todo.id} className="todo">
          <h3>{todo.name}</h3>
          <p>{todo.description}</p>
          <p>Due: {todo.duedate}</p>
          <p className={todo.active ? "active-status" : "done-status"}>
  {todo.active ? "Active" : "Done"}
</p>

          <button onClick={() => handleToggle(todo)}>
            Toggle Status
          </button>

          <button onClick={() => handleDelete(todo.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;