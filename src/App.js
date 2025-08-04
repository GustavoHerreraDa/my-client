import logo from './logo.svg';
import './App.css';
import React, { useEffect, useState } from "react";
import { getTasks, createTask } from "./Services/TaskServices";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ id: 0, name: "", description: "" });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Error cargando tareas:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updated = await createTask(newTask);
      setTasks(updated);
      setNewTask({ id: 0, name: "", description: "" });
    } catch (error) {
      console.error("Error creando tarea:", error);
    }
  };
  
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Lista de Tareas</h1>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <strong>{t.name}</strong> - {t.description}
          </li>
        ))}
      </ul>

      <h2>Nueva Tarea</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
        <input
          type="number"
          placeholder="Id"
          value={newTask.id}
          onChange={(e) => setNewTask({ ...newTask, id: Number(e.target.value) })}
        />
        <input
          placeholder="Nombre"
          value={newTask.name}
          onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
        />
        <input
          placeholder="Descripción"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
        />
        <button type="submit">Crear</button>
      </form>
    </div>
  );
}

export default App;
