<template>
  <div class="form-card">
    <h3>Registrar Departamento</h3>

    <div class="input-group">
      <label>Nombre del Departamento:</label>
      <input type="text" v-model="department.Name" />
    </div>

    <button @click="registerDepartment">Registrar</button>

    <p v-if="message" :class="messageType">{{ message }}</p>
  </div>
</template>

<script>
import api from "../api/api"; // usando tu instancia de Axios con token

export default {
  name: "CreateDepartment",
  data() {
    return {
      department: {
        Name: "",
      },
      message: "",
      messageType: "", // success o error
    };
  },
  methods: {
    async registerDepartment() {
      if (!this.department.Name) {
        this.message = "El nombre del departamento es obligatorio";
        this.messageType = "error-msg";
        return;
      }

      try {
        const response = await api.post("/departamentos", this.department);
        this.message = "Departamento registrado correctamente";
        this.messageType = "success-msg";

        // Limpiar formulario
        this.department.Name = "";
      } catch (error) {
        this.message =
          error.response?.data?.mensaje || "Error registrando departamento";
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
  max-width: 400px;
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

input {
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
