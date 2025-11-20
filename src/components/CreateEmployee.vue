<template>
  <div class="form-card">
    <h3>Registrar Empleado</h3>

    <div class="input-group">
      <label>Identificación:</label>
      <input type="number" v-model="employee.Identification" />
    </div>

    <div class="input-group">
      <label>Nombre:</label>
      <input type="text" v-model="employee.FirstName" />
    </div>

    <div class="input-group">
      <label>Apellido:</label>
      <input type="text" v-model="employee.LastName" />
    </div>

    <div class="input-group">
      <label>Acceso permitido:</label>
      <select v-model="employee.Access">
        <option :value="true">Sí</option>
        <option :value="false">No</option>
      </select>
    </div>

    <div class="input-group">
      <label>Departamento:</label>
      <select v-model="employee.DepartmentID">
        <option v-for="dept in departments" :key="dept.ID" :value="dept.ID">
          {{ dept.Name }}
        </option>
      </select>
    </div>

    <button @click="registerEmployee">Registrar</button>

    <p v-if="message" :class="messageType">{{ message }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "CreateEmployee",
  data() {
    return {
      employee: {
        Identification: null,
        FirstName: "",
        LastName: "",
        Access: true,
        DepartmentID: null,
      },
      departments: [], // para llenar el select
      message: "",
      messageType: "", // success o error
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
    async registerEmployee() {
      // Validaciones simples
      if (
        !this.employee.Identification ||
        !this.employee.FirstName ||
        !this.employee.LastName ||
        !this.employee.DepartmentID
      ) {
        this.message = "Todos los campos son obligatorios";
        this.messageType = "error-msg";
        return;
      }

      try {
        const response = await axios.post(
          "http://localhost:8081/api/empleados",
          this.employee
        );
        this.message = "Empleado registrado correctamente";
        this.messageType = "success-msg";

        // Limpiar formulario
        this.employee = {
          Identification: null,
          FirstName: "",
          LastName: "",
          Access: true,
          DepartmentID: null,
        };
      } catch (error) {
        this.message =
          error.response?.data?.mensaje || "Error registrando empleado";
        this.messageType = "error-msg";
      }
    },
  },
};
</script>

<style scoped>
.form-card {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  max-width: 500px;
}

.input-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}

label {
  margin-bottom: 4px;
  font-weight: bold;
}

input, select {
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

button {
  padding: 10px;
  border: none;
  background-color: #4f46e5;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background-color: #4338ca;
}

.success-msg {
  color: green;
  margin-top: 10px;
}

.error-msg {
  color: red;
  margin-top: 10px;
}
</style>
