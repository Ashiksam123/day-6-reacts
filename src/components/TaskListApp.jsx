// TaskListApp.jsx
import React, { useState } from 'react';

function TaskListApp() {
  const [tasks, setTasks] = useState([]);      // state for task list
  const [taskInput, setTaskInput] = useState(""); // state for input field

  // Add a new task
  const addTask = () => {
    if (taskInput.trim() !== "") {
      setTasks([...tasks, taskInput]); // add task to array
      setTaskInput(""); // clear input
    }
  };

  // Remove the last task
  const removeLastTask = () => {
    setTasks(prevTasks => prevTasks.slice(0, -1));
  };

  return (
    <div>
      <h2>Task List</h2>
      <input
        type="text"
        placeholder="Enter a task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
      <button onClick={removeLastTask} disabled={tasks.length === 0}>
        Remove Last Task
      </button>

      {tasks.length === 0 ? (
        <p>No tasks added</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskListApp;
