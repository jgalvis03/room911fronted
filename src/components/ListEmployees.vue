<template>
  <div class="employees-card">
    <h3>Empleados registrados</h3>

    <!-- FILTROS -->
    <div class="filters">
      <input v-model="filters.name" placeholder="Filtrar por nombre" />
      <input v-model="filters.lastname" placeholder="Filtrar por apellido" />
      <input v-model="filters.identification" placeholder="Identificación" />

      <!-- Dropdown para departamento -->
      <select v-model="filters.department">
        <option value="">-- Todos los departamentos --</option>
        <option v-for="dept in departments" :key="dept.ID" :value="dept.ID">
          {{ dept.Name }}
        </option>
      </select>

      <button @click="applyFilters">Buscar</button>
      <button @click="resetFilters">Limpiar</button>
    </div>

    <!-- TABLA -->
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
          <tr v-for="emp in paginatedEmployees" :key="emp.ID">
            <td>{{ emp.ID }}</td>
            <td>{{ emp.Identification }}</td>
            <td>{{ emp.FirstName }}</td>
            <td>{{ emp.LastName }}</td>
            <td>
              <span :class="emp.Access ? 'status-allowed' : 'status-denied'">
                {{ emp.Access ? "Permitido" : "Denegado" }}
              </span>
            </td>
            <td>{{ emp.Department?.Name || "N/A" }}</td>
            <td>
              <button class="edit-btn" @click="editarEmpleado(emp.ID)">Editar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- PAGINACIÓN -->
    <div class="pagination" v-if="totalPages > 1">
      <button @click="prevPage" :disabled="currentPage === 1">‹</button>
      <button 
        v-for="page in totalPages" 
        :key="page" 
        @click="goToPage(page)" 
        :class="{ active: page === currentPage }"
      >
        {{ page }}
      </button>
      <button @click="nextPage" :disabled="currentPage === totalPages">›</button>
    </div>

    <!-- MODAL DE EDICIÓN -->
    <div v-if="empleadoSeleccionado" class="modal-overlay">
      <div class="modal">
        <h3>Editando empleado #{{ empleadoSeleccionado }}</h3>

        <label>Nombre:</label>
        <input v-model="form.FirstName" type="text" />

        <label>Apellido:</label>
        <input v-model="form.LastName" type="text" />

        <label>Identificación:</label>
        <input v-model="form.Identification" type="number" />

        <label>Acceso:</label>
        <select v-model="form.Access">
          <option :value="true">Permitido</option>
          <option :value="false">Denegado</option>
        </select>

        <label>Departamento:</label>
        <select v-model="form.DepartmentID">
          <option disabled value="">-- Selecciona --</option>
          <option v-for="dept in departments" :key="dept.ID" :value="dept.ID">
            {{ dept.Name }}
          </option>
        </select>

        <div class="modal-buttons">
          <button class="save-btn" @click="guardarCambios">Guardar cambios</button>
          <button class="cancel-btn" @click="empleadoSeleccionado = null">Cancelar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import employeeService from "../services/employeesService";
import api from "../api/api";

export default {
  name: "ListEmployeesCard",
  data() {
    return {
      employees: [],
      empleadoSeleccionado: null,
      departments: [],
      form: { FirstName: "", LastName: "", Identification: "", Access: false, DepartmentID: "" },
      filters: { name: "", lastname: "", identification: "", department: "" },
      currentPage: 1,
      perPage: 10
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.employees.length / this.perPage);
    },
    paginatedEmployees() {
      const start = (this.currentPage - 1) * this.perPage;
      return this.employees.slice(start, start + this.perPage);
    }
  },
  mounted() {
    this.fetchEmployees();
    this.fetchDepartments();
  },
  methods: {
    async fetchEmployees() {
      try {
        const response = await employeeService.list(this.filters);
        this.employees = response.data.data || [];
      } catch (error) { console.error("Error al cargar empleados:", error); }
    },
    async fetchDepartments() {
      try {
        const response = await api.get("/departamentos");
        this.departments = response.data.data || [];
      } catch (error) { console.error("Error al cargar departamentos:", error); }
    },
    editarEmpleado(id) {
      const emp = this.employees.find(e => e.ID === id);
      if (!emp) return;
      this.empleadoSeleccionado = id;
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
        await employeeService.update(this.empleadoSeleccionado, this.form);
        alert("Empleado actualizado correctamente");
        this.empleadoSeleccionado = null;
        this.fetchEmployees();
      } catch (error) {
        console.error("Error actualizando:", error);
        alert("No se pudieron guardar los cambios");
      }
    },
    applyFilters() { this.fetchEmployees(); this.currentPage = 1; },
    resetFilters() {
      this.filters = { name: "", lastname: "", identification: "", department: "" };
      this.fetchEmployees();
      this.currentPage = 1;
    },
    prevPage() { if (this.currentPage > 1) this.currentPage--; },
    nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; },
    goToPage(page) { this.currentPage = page; }
  }
};
</script>

<style scoped>
.employees-card {
  background: #fefefe;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  color: #333;
}

/* FILTROS */
.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.filters input, .filters select { padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 6px; }
.filters button { padding: 10px 14px; border: none; border-radius: 6px; cursor: pointer; background: #2563eb; color: #fff; font-weight: 500; transition: 0.2s; }
.filters button:hover { background: #1d4ed8; }

/* TABLA */
.table-container { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th, td { padding: 14px 12px; border-bottom: 1px solid #e5e7eb; text-align: left; }
th { background-color: #f3f4f6; font-weight: 600; color: #374151; }
tbody tr:nth-child(even) { background-color: #fafafa; }
tr:hover { background-color: #e5e7eb; }
.status-allowed { color: #059669; font-weight: 500; }
.status-denied { color: #b91c1c; font-weight: 500; }
.edit-btn { background: #2563eb; color: white; padding: 6px 12px; border-radius: 6px; border: none; cursor: pointer; }
.edit-btn:hover { background: #1d4ed8; }

/* PAGINACIÓN */
.pagination {
  margin-top: 25px;
  display: flex;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
}
.pagination button {
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid #d1d5db;
  background: #fff;
  border-radius: 6px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.pagination button:hover { background: #f3f4f6; border-color: #2563eb; color: #2563eb; }
.pagination button:disabled { cursor: not-allowed; opacity: 0.5; background: #f9fafb; }
.pagination button.active { background: #2563eb; color: #fff; border-color: #2563eb; }

/* MODAL */
.modal-overlay { 
  position: fixed;
  top: 0;
  left: 0; 
  width: 100%; 
  height: 100%; 
  background: rgba(0, 0, 0, 0.5); 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  z-index: 1000; 
}

.modal { 
  background: #f8f9fa; 
  padding: 25px; 
  border-radius: 12px; 
  width: 420px; 
  max-width: 90%; 
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3); 
}

.modal label { 
  display: block; 
  margin-top: 10px; 
  font-weight: 600; 
}

.modal input, 
.modal select { 
  width: 100%; 
  padding: 10px; 
  margin-top: 4px; 
  border: 1px solid #d1d5db; 
  border-radius: 6px; 
}

.modal-buttons { 
  margin-top: 15px; 
  display: flex; 
  justify-content: flex-end; 
  gap: 10px; 
}

.save-btn { 
  background: #16a34a; 
  color: #fff; 
  padding: 10px 16px; 
  border-radius: 6px; 
  border: none; 
  cursor: pointer; 
}

.save-btn:hover { 
  background: #15803d; 
}

.cancel-btn { 
  background: #ef4444; 
  color: #fff; 
  padding: 10px 16px; 
  border-radius: 6px; 
  border: none; 
  cursor: pointer; 
}

.cancel-btn:hover { 
  background: #dc2626; 
}

</style>
