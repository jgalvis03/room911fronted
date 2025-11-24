<template>
  <div class="form-card">
    <h3>Registrar Administrador</h3>

    <div class="input-group">
      <label>Usuario:</label>
      <input type="text" v-model="admin.Username" />
    </div>

    <div class="input-group">
      <label>Contraseña:</label>
      <input type="password" v-model="admin.Password" />
    </div>

    <button @click="registerAdmin">Registrar</button>

    <p v-if="message" :class="messageType">{{ message }}</p>
  </div>
</template>

<script>
import api from "../api/api";

export default {
  name: "CreateAdmin",
  data() {
    return {
      admin: {
        Username: "",
        Password: "",
        Role: "admin_room_911", // predefinido
      },
      message: "",
      messageType: "", // success o error
    };
  },
  methods: {
    async registerAdmin() {
      // Validaciones básicas
      if (!this.admin.Username || !this.admin.Password) {
        this.message = "Todos los campos son obligatorios";
        this.messageType = "error-msg";
        return;
      }

      try {
        const response = await api.post("/admin", this.admin);
        this.message = "Administrador registrado correctamente";
        this.messageType = "success-msg";

        // Limpiar formulario
        this.admin.Username = "";
        this.admin.Password = "";
      } catch (error) {
        this.message =
          error.response?.data?.mensaje || "Error registrando administrador";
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
