import React from "react";

import "./list.css";

export default function List({ todoList, updateTaskState, deleteTask }) {
  function onCheckChange(e) {
    const isChecked = e.currentTarget.checked;
    updateTaskState(e.currentTarget.id, isChecked);
  }

  return (
    <div className="todoListUl">
      <ul>
        {todoList.length !== 0 ? (
          todoList.map((task, i) => {
            return (
              <li
                key={task.id}
                style={{
                  backgroundColor: task.isDone
                    ? "var(--col-green-withOpacity)"
                    : "var(--col-primary-withOpacity)",
                }}
              >
                <label
                  htmlFor={task.id}
                  style={{
                    textDecoration: task.isDone ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </label>
                <div className="options-wrapper">
                  <button onClick={() => deleteTask(task.id)}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      height="28"
                      fill="#ffffff"
                    >
                      <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
                    </svg>
                  </button>
                  <input
                    type="checkbox"
                    name="taskCheckBox"
                    checked={task.isDone}
                    id={task.id}
                    onChange={onCheckChange}
                  />
                </div>
              </li>
            );
          })
        ) : (
          <li>
            <label
              style={{
                textAlign: "center",
                width: "100%",
              }}
            >
              No tasks pending. Add some!
            </label>
          </li>
        )}
      </ul>
    </div>
  );
}
