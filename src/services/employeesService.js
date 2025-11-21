import api from "../api/api";

export default {
  // lista de empleados con params opcionales { name, lastname, identification, department }
  list(params = {}) {
    return api.get("/empleados", { params });
  },

  // actualizar empleado por id
  update(id, data) {
    return api.put(`/empleados/${id}`, data);
  },

  // obtener un empleado por id (opcional)
  get(id) {
    return api.get(`/empleados/${id}`);
  }
}
