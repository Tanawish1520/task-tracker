import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React', completed: false, priority: 'High' },
    { id: 2, text: 'Build a project', completed: true, priority: 'Medium' },
  ]);

  const [darkMode, setDarkMode] = useState(false);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Medium');

  const addTask = (e) => {
    e.preventDefault();
    if (!text) return;
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority,
    };
    setTasks([newTask, ...tasks]);
    setText('');
    setPriority('Medium');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getPriorityColor = (p) => {
    switch(p) {
      case 'High': return '#ff6b6b';
      case 'Medium': return '#feca57';
      case 'Low': return '#1dd1a1';
      default: return '#ccc';
    }
  };

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <header>
        <h1>Task Tracker</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <form onSubmit={addTask} className="add-task-form">
        <input
          type="text"
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <div className="task-list">
        {tasks.map(task => (
          <div
            key={task.id}
            className={`task ${task.completed ? 'completed' : ''}`}
            style={{ borderLeft: `5px solid ${getPriorityColor(task.priority)}` }}
          >
            <span onClick={() => toggleComplete(task.id)}>{task.text}</span>
            <div className="task-buttons">
              <span className="priority">{task.priority}</span>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
