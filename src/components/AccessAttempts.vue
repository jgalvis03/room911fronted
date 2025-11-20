<template>
  <div class="access-attempts">
    <h3>Intentos de acceso recientes</h3>

    <!-- Caja para escribir ID y generar PDF -->
    <div class="pdf-box">
      <input 
        v-model="employeeID" 
        type="number" 
        placeholder="ID del empleado"
      />

      <button @click="generarPDF">
        Generar PDF
      </button>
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
          <tr v-for="intento in accessAttempts" :key="intento.ID">
            <td>{{ formatDate(intento.CreatedAt) }}</td>
            <td>{{ intento.Employee.FirstName }} {{ intento.Employee.LastName }}</td>
            <td>{{ intento.Employee.Department?.Name }}</td>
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
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "AccessAttempts",
  data() {
    return {
      accessAttempts: [],
      employeeID: ""
    };
  },
  mounted() {
    this.fetchAccessAttempts();
  },
  methods: {
    async fetchAccessAttempts() {
      try {
        const response = await axios.get("http://localhost:8081/api/access_attempts");
        this.accessAttempts = response.data.data || [];
      } catch (error) {
        console.error("Error al cargar intentos:", error);
      }
    },

    // Convertir CreatedAt → formato legible
    formatDate(dateStr) {
      if (!dateStr) return "N/A";
      const date = new Date(dateStr);
      return date.toLocaleString("es-CO", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    },

    async generarPDF() {
      if (!this.employeeID) {
        alert("Ingresa un ID de empleado primero");
        return;
      }

      try {
        const url = `http://localhost:8081/api/access_attempts/empleados/${this.employeeID}/pdf`;

        const response = await axios.get(url, { responseType: "blob" });

        const fileURL = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = fileURL;
        link.download = `reporte_empleado_${this.employeeID}.pdf`;
        link.click();
      } catch (error) {
        alert("No se pudo generar el PDF. Revisa el ID.");
        console.error(error);
      }
    }
  },
};
</script>

<style scoped>
.access-attempts {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

h3 {
  margin-bottom: 15px;
  color: #333;
}

/* Caja para input + botón */
.pdf-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.pdf-box input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.pdf-box button {
  background: #3b82f6;
  color: white;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.pdf-box button:hover {
  background: #2563eb;
}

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

.status-allowed {
  color: green;
  font-weight: bold;
}

.status-denied {
  color: red;
  font-weight: bold;
}
</style>
