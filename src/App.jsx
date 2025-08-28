import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import List from "./components/List";
import NewTask from "./components/NewTask";

const h1Style = { textAlign: "center", margin: "1.5rem 0", fontSize: "2rem" };

function App() {
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    const initialTodoList = JSON.parse(localStorage.getItem("todoList"));
    setTodoList(initialTodoList ? initialTodoList : []);
  }, []);

  useEffect(
    () => localStorage.setItem("todoList", JSON.stringify(todoList)),
    [todoList]
  );

  function updateTaskState(id, state) {
    setTodoList((tasks) => {
      return tasks.map((task) =>
        task.id == id ? { ...task, isDone: state } : task
      );
    });
  }

  function deleteTask(id) {
    setTodoList((tasks) => {
      return tasks.filter((task) => task.id !== id);
    });
  }

  function addTask(title) {
    const id = uuidv4();
    const newTask = {
      id: id,
      title: title,
      isDone: false,
    };
    setTodoList(() => [...todoList, newTask]);
  }

  return (
    <>
      <h1 style={h1Style}>ToDo 🥲</h1>
      <List
        todoList={todoList}
        updateTaskState={updateTaskState}
        deleteTask={deleteTask}
      ></List>
      <NewTask addTask={addTask}></NewTask>
      <pre>
        Crafted with ❤️ by &nbsp;
        <a href="https://www.linkedin.com/in/anaghcodes" target="_blank">
          anaghcodes
        </a>
      </pre>
    </>
  );
}

export default App;
