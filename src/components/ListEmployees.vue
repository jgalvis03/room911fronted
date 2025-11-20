<template>
  <div class="employees-card">
    <h3>Empleados registrados</h3>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Identificación</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Acceso</th>
            <th>Departamento</th>
            <th>Editar</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="emp in employees" :key="emp.ID">
            <td>{{ emp.ID }}</td>
            <td>{{ emp.Identification }}</td>
            <td>{{ emp.FirstName }}</td>
            <td>{{ emp.LastName }}</td>
            <td>
              <span :class="emp.Access ? 'status-allowed' : 'status-denied'">
                {{ emp.Access ? 'Permitido' : 'Denegado' }}
              </span>
            </td>
            <td>{{ emp.Department?.Name || 'N/A' }}</td>
            
            <!-- BOTÓN EDITAR -->
            <td>
              <button class="edit-btn" @click="editarEmpleado(emp.ID)">
                Editar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- FORMULARIO DE EDICIÓN -->
    <div v-if="empleadoSeleccionado" class="edit-form">
      <h3>Editando empleado #{{ empleadoSeleccionado }}</h3>

      <label>Nombre:</label>
      <input v-model="form.FirstName" type="text">

      <label>Apellido:</label>
      <input v-model="form.LastName" type="text">

      <label>Identificación:</label>
      <input v-model="form.Identification" type="number">

      <label>Acceso:</label>
      <select v-model="form.Access">
        <option :value="true">Permitido</option>
        <option :value="false">Denegado</option>
      </select>

      <label>Departamento ID:</label>
      <input v-model="form.DepartmentID" type="number">

      <button class="save-btn" @click="guardarCambios">
        Guardar cambios
      </button>

      <button class="cancel-btn" @click="empleadoSeleccionado = null">
        Cancelar
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ListEmployeesCard",

  data() {
    return {
      employees: [],
      empleadoSeleccionado: null,

      // formulario editable
      form: {
        FirstName: "",
        LastName: "",
        Identification: "",
        Access: false,
        DepartmentID: ""
      }
    };
  },

  mounted() {
    this.fetchEmployees();
  },

  methods: {
    async fetchEmployees() {
      try {
        const response = await axios.get("http://localhost:8081/api/empleados");
        this.employees = response.data.data || [];
      } catch (error) {
        console.error("Error al cargar empleados:", error);
      }
    },

    editarEmpleado(id) {
      const emp = this.employees.find(e => e.ID === id);
      if (!emp) return;

      this.empleadoSeleccionado = id;

      // rellenar formulario con datos reales
      this.form = {
        FirstName: emp.FirstName,
        LastName: emp.LastName,
        Identification: emp.Identification,
        Access: emp.Access,
        DepartmentID: emp.Department?.ID || ""
      };
    },

    async guardarCambios() {
      try {
        const url = `http://localhost:8081/api/empleados/${this.empleadoSeleccionado}`;

        await axios.put(url, this.form);

        alert("Empleado actualizado correctamente");

        this.empleadoSeleccionado = null;
        this.fetchEmployees(); // recargar tabla
      } catch (error) {
        console.error("Error actualizando:", error);
        alert("No se pudieron guardar los cambios");
      }
    }
  }
};
</script>

<style scoped>
/* Tarjeta general */
.employees-card {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

h3 {
  margin-bottom: 15px;
  color: #333;
}

/* Tabla */
.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px 10px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  background-color: #f0f0f0;
}

tr:hover {
  background-color: #f9f9f9;
}

/* Estados */
.status-allowed {
  color: green;
  font-weight: bold;
}

.status-denied {
  color: red;
  font-weight: bold;
}

/* Botón editar */
.edit-btn {
  background: #3b82f6;
  color: white;
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.edit-btn:hover {
  background: #2563eb;
}

/* Formulario de edición */
.edit-form {
  margin-top: 25px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 10px;
  border: 1px solid #ddd;
}

.edit-form label {
  display: block;
  margin-top: 10px;
  font-weight: bold;
}

.edit-form input,
.edit-form select {
  width: 100%;
  padding: 8px;
  margin-top: 4px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

/* Botón guardar */
.save-btn {
  margin-top: 15px;
  background: #16a34a;
  color: white;
  padding: 10px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.save-btn:hover {
  background: #15803d;
}

/* Botón cancelar */
.cancel-btn {
  margin-left: 10px;
  background: #ef4444;
  color: white;
  padding: 10px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.cancel-btn:hover {
  background: #dc2626;
}
</style>
