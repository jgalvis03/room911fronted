<template>
  <div class="access-attempts">
    <h3>Intentos de acceso recientes</h3>

    <div class="pdf-box">
      <input v-model="employeeID" type="number" placeholder="ID del empleado" />
      <button @click="generarPDF">Generar PDF</button>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Fecha / Hora</th>
            <th>Nombre</th>
            <th>Departamento</th>
            <th>Estado</th>
            <th>Mensaje</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="intento in paginatedAttempts" :key="intento.ID">
            <td>{{ formatDate(intento.CreatedAt) }}</td>
            <td>{{ intento.Employee.FirstName }} {{ intento.Employee.LastName }}</td>
            <td>{{ intento.Employee.Department?.Name || 'N/A' }}</td>
            <td>
              <span :class="intento.Allowed ? 'status-allowed' : 'status-denied'">
                {{ intento.Allowed ? 'Permitido' : 'Denegado' }}
              </span>
            </td>
            <td>{{ intento.message }}</td>
          </tr>
        </tbody>
      </table>
    </div>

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
  </div>
</template>

<script>
import api from "../api/api";

export default {
  name: "AccessAttempts",
  data() {
    return {
      accessAttempts: [],
      employeeID: "",
      currentPage: 1,
      perPage: 10,
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.accessAttempts.length / this.perPage);
    },
    paginatedAttempts() {
      const start = (this.currentPage - 1) * this.perPage;
      return this.accessAttempts.slice(start, start + this.perPage);
    },
  },
  mounted() {
    this.fetchAccessAttempts();
  },
  methods: {
    async fetchAccessAttempts() {
      try {
        const response = await api.get("/access_attempts");
        this.accessAttempts = response.data.data || [];
      } catch (error) {
        console.error("Error al cargar intentos:", error);
      }
    },
    formatDate(dateStr) {
      if (!dateStr) return "N/A";
      const date = new Date(dateStr);
      return date.toLocaleString("es-CO", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    },
    async generarPDF() {
      if (!this.employeeID) {
        alert("Ingresa un ID de empleado primero");
        return;
      }
      try {
        const url = `/access_attempts/empleados/${this.employeeID}/pdf`;
        const response = await api.get(url, { responseType: "blob" });
        const fileURL = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = fileURL;
        link.download = `reporte_empleado_${this.employeeID}.pdf`;
        link.click();
      } catch (error) {
        alert("No se pudo generar el PDF. Revisa el ID.");
        console.error(error);
      }
    },
    prevPage() {
      if (this.currentPage > 1) this.currentPage--;
    },
    nextPage() {
      if (this.currentPage < this.totalPages) this.currentPage++;
    },
    goToPage(page) {
      this.currentPage = page;
    },
  },
};
</script>

<style scoped>
.access-attempts {
  background: #fefefe;
  padding: 30px;
  border-radius: 12px;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  color: #333;
}

h3 {
  margin-bottom: 20px;
  font-size: 22px;
  font-weight: 600;
  color: #1f2937;
}

.pdf-box {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.pdf-box input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
}

.pdf-box button {
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.pdf-box button:hover {
  background: #1d4ed8;
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th, td {
  padding: 14px 12px;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
}

th {
  background-color: #f3f4f6;
  font-weight: 600;
  color: #374151;
}

tbody tr:nth-child(even) {
  background-color: #fafafa;
}

tr:hover {
  background-color: #e5e7eb;
}

.status-allowed {
  color: #059669;
  font-weight: 500;
}

.status-denied {
  color: #b91c1c;
  font-weight: 500;
}

/* Paginación */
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
  color: #374151; /* color por defecto */
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination button:hover {
  background: #f3f4f6;
  border-color: #2563eb;
  color: #2563eb;
}

.pagination button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  background: #f9fafb;
}

.pagination button.active {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

</style>