import { useState } from "react";

function TodoPage() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // ADD or UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    if (editIndex !== null) {
      // UPDATE
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // ADD
      setTodos([...todos, task]);
    }

    setTask("");
  };

  // DELETE
  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // EDIT
  const handleEdit = (index) => {
    setTask(todos[index]);
    setEditIndex(index);
  };

  return (
    <div className="todo-page">
      <h2>📝 Todo List</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      {/* LIST */}
      <ul className="todo-list">
        {todos.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <div>
              <button onClick={() => handleEdit(index)}>✏️</button>
              <button onClick={() => handleDelete(index)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoPage;
