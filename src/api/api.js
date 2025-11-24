import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081/api",
});

// Interceptor para enviar token
api.interceptors.request.use((config) => {
  if (config.url !== "/login") {
    const token = localStorage.getItem("adminToken"); // mismo nombre
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;