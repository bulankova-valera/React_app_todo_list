import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, { text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1> Мои задачи</h1>
        
        <div className="input-container">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Что нужно сделать?"
          />
          <button onClick={addTask}>Добавить</button>
        </div>

        <div className="tasks-list">
          {tasks.length === 0 ? (
            <p className="empty">Нет задач. Добавьте первую!</p>
          ) : (
            tasks.map((task, index) => (
              <div key={index} className="task-item">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(index)}
                />
                <span className={task.completed ? 'completed' : ''}>
                  {task.text}
                </span>
                <button onClick={() => deleteTask(index)}>🗑️</button>
              </div>
            ))
          )}
        </div>

        {tasks.length > 0 && (
          <div className="stats">
            <p> Выполнено: {tasks.filter(t => t.completed).length} из {tasks.length}</p>
          </div>
        )}

        <div className="docker-info">
          <p>Приложение работает в Docker контейнере</p>
        </div>
      </div>
    </div>
  );
}

export default App;