import { useEffect, useState } from "react";
import "./App.css";

interface Todo {
  id: number;
  description: string;
  isCompleted: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [taskTitle, setTaskTitle] = useState<string>("");

  const handleUpdate = () => {
    console.log("Saved now!");
  };

  const handleAdd = async () => {
    if (!taskTitle.trim()) return;

    try {
      const response = await fetch(
        "https://todo-backend-50yx.onrender.com/todo",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ description: taskTitle, isCompleted: false })
        }
      );

      if (response.ok) {
        const newTask = await response.json();
        setTodos((prev) => [...prev, newTask]);
        setTaskTitle("");
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  useEffect(() => {
    fetch("https://todo-backend-50yx.onrender.com/todo")
      .then((response) => response.json())
      .then((data) => setTodos(data))
      .catch((error) => console.error("Error: ", error));
  }, []); // called only during inital load

  return (
    <div className="bg-blue-100 min-h-screen text-center flex flex-col items-center">
      <h1 className="text-3xl font-bold pt-16 pb-4">Tasks</h1>
      <div className="space-x-2 flex w-fit">
        <input
          placeholder="Describe the task"
          className="border border-blue-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500 bg-white text-blue-900"
          onChange={(e) => setTaskTitle(e.target.value)}
          value={taskTitle}
        />
        <button
          className="bg-blue-700 rounded-lg shadow-lg text-white p-2 cursor-pointer"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>

      <div className="mt-4 w-90 space-y-2">
        {todos.map((todo) => (
          <div
            className="flex bg-blue-300 p-2 space-x-2 rounded-md justify-between items-center text-blue-800"
            key={todo.id}
          >
            <p>{todo.description}</p>
            <button
              className="cursor-pointer bg-white p-1 rounded-lg text-blue-500"
              onClick={handleUpdate}
            >
              Done
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;
