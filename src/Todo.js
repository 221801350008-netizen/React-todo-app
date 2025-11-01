import { useState } from "react";
import Task from "./Task";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div>
      <h2>ToDo App</h2>
      <form onSubmit={addTask}>
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
 placeholder="Enter a task"
        />
        <button type="submit">Add</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks yet ✅</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <Task key={index} task={task} index={index} deleteTask={deleteTask} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default Todo;
