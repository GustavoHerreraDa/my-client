import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api/task"
});

// Obtener todas las tareas
export const getTasks = async () => {
  const response = await API.get("/");
  return response.data;
};

// Crear una nueva tarea
export const createTask = async (task) => {
  const response = await API.post("/create", task);
  return response.data;
};