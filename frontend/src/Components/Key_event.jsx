// src/Components/Key_event.jsx
import { useState } from "react";

export default function TodoList() {
  // initial tasks in state
  const [tasks, setTasks] = useState([
    { id: 1, title: "study", isDone: false },
    { id: 2, title: "sleep", isDone: false },
    { id: 3, title: "code", isDone: false },
  ]);

  // controlled input
  const [newTitle, setNewTitle] = useState("");

  // add a new todo
  function addTodoItem() {
    const title = newTitle.trim();
    if (!title) return;

    setTasks((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((t) => t.id)) + 1 : 1;
      return [...prev, { id: nextId, title, isDone: false }];
    });

    setNewTitle("");
  }

  // allow Enter key to add
  function handleKeyDown(e) {
    if (e.key === "Enter") addTodoItem();
  }

  return (
    <div style={{ maxWidth: 560, margin: "24px auto", padding: 16 }}>
      <h2>To Do List</h2>

      <ul>
        {tasks.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input
          type="text"
          placeholder="Add a task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ flex: 1, padding: "8px 10px" }}
        />
        <button onClick={addTodoItem}>Add Item</button>
      </div>
    </div>
  );
}

