// TaskList.jsx
import React, { useState } from 'react';

function TaskList() {
  const [tasks, setTasks] = useState(["Task 1", "Task 2", "Task 3"]); // initial tasks

  const removeLastTask = () => {
    setTasks(prevTasks => prevTasks.slice(0, -1));
  };

  return (
    <div>
      <h3>Tasks:</h3>
      {tasks.length === 0 ? (
        <p>List is empty</p> // conditional rendering
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
      <button onClick={removeLastTask} disabled={tasks.length === 0}>
        Remove Last Task
      </button>
    </div>
  );
}

export default TaskList;
