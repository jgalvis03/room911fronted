<template>
  <div class="employees-card">
    <h3>Departamentos registrados</h3>
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="dept in departments" :key="dept.ID">
            <td>{{ dept.ID }}</td>
            <td>{{ dept.Name }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ListDepartmentsCard",
  data() {
    return {
      departments: [],
    };
  },
  mounted() {
    this.fetchDepartments();
  },
  methods: {
    async fetchDepartments() {
      try {
        const response = await axios.get("http://localhost:8081/api/departamentos");
        this.departments = response.data.data || [];
      } catch (error) {
        console.error("Error al cargar departamentos:", error);
      }
    },
  },
};
</script>

<style scoped>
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
