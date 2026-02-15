import { useState, useContext } from "react";
import { BoardContext } from "../context/BoardContext";

function TaskForm({ column }) {
  const { createTask } = useContext(BoardContext);
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return alert("Title required");

    createTask(column, {
      title,
      description: "",
      priority: "Medium",
      dueDate: "",
      tags: ""
    });

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TaskForm;
