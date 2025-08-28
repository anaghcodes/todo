import { useState } from "react";
import "./new-task.css";

export default function NewTask({ addTask }) {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  function onInputChange(e) {
    setNewTaskTitle(() => e.target.value);
  }

  function onSubmit(e) {
    addTask(newTaskTitle);
    setNewTaskTitle("");
  }

  return (
    <div className="newTask">
      <input
        type="text"
        placeholder="Add new task..."
        value={newTaskTitle}
        onChange={onInputChange}
        onKeyDown={(e) => (e.key === "Enter" ? onSubmit(e) : null)}
      />
      <button onClick={onSubmit}>
        <span>Add</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
          height="32px"
          fill="#ffffff"
        >
          <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
        </svg>
      </button>
    </div>
  );
}
