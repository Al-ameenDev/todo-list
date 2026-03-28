import { useContext, useState } from 'react'
import './App.css'
import { ThemeContext } from "./Context/ThemeContext"


function App() {
  const [theme, setTheme] = useState (ThemeContext);
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (input.length === 0) return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      date: new Date().toLocaleString(),
    };

    setTasks([newTask, ...tasks]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const editTask = (id) => {
    const newText = prompt("Edit task:");
    if (!newText) return;

    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
    <>
      <div style={{ backgroundColor: theme, color: theme == "black" ? "brown" : "black ", height: "100vh" }}>
            <div className="container">
        <h1>TODO LIST</h1>

        <div className="top-bar">
          <input
            type="text"
            placeholder="Enter task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={addTask}>Add Task</button>

          <select onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="all">Completed</option>
            <option value="all">Active</option>

          </select>
        </div>

        <div className="task-list">
          {filteredTasks.map((task) => (
            <div className="task" key={task.id}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}

              />

              <div className="task-info">
                <p className={task.completed ? "completed" : ""}>
                  {task.text}
                </p>
                <small>{task.date}</small>
              </div>

              <div className="actions">
                <button onClick={() => editTask(task.id)}>✏️</button>
                <button onClick={() => deleteTask(task.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
        <span className="theme" onClick={() => setTheme(theme === 'black' ? 'white' : 'black')}>
          {theme === 'black' ? '☀' : '🌑'}
        </span>
      </div>
  

    </>
  );
}
export default App