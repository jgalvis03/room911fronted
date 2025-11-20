<template>
  <div class="page">
    <div class="card">
      <h2>Login Administrador</h2>

      <div class="input-group">
        <label>Usuario:</label>
        <input
          type="text"
          v-model="username"
          :class="{ errorInput: errors.username }"
        />
        <p v-if="errors.username" class="error-msg">{{ errors.username }}</p>
      </div>

      <div class="input-group">
        <label>Contraseña:</label>
        <input
          type="password"
          v-model="password"
          :class="{ errorInput: errors.password }"
        />
        <p v-if="errors.password" class="error-msg">{{ errors.password }}</p>
      </div>

      <button @click="login" :disabled="loading">
        {{ loading ? "Ingresando..." : "Ingresar" }}
      </button>

      <p v-if="errors.general" class="error-msg" style="text-align:center;">
        {{ errors.general }}
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "AdminLogin",
  data() {
    return {
      username: "",
      password: "",
      errors: {
        username: null,
        password: null,
        general: null,
      },
      loading: false,
    };
  },
  methods: {
    async login() {
      // Reset errores
      this.errors.username = null;
      this.errors.password = null;
      this.errors.general = null;

      // Validaciones frontend
      if (!this.username) this.errors.username = "El usuario es obligatorio.";
      if (!this.password) this.errors.password = "La contraseña es obligatoria.";
      if (this.errors.username || this.errors.password) return;

      this.loading = true;

      try {
        const response = await axios.post("http://localhost:8081/api/login", {
          username: this.username,
          password: this.password,
        });

        // Guardar token para simular sesión
        localStorage.setItem("adminToken", response.data.data.token);

        // Redirigir al panel de admin
        this.$router.push("/admin-panel");
      } catch (error) {
        if (error.response) {
          this.errors.general = error.response.data.mensaje || "Error en el login";
        } else {
          this.errors.general = "Error de conexión con el servidor";
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style>
.page {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f2f2f2;
}

.card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  width: 320px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.input-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

label {
  font-size: 14px;
  margin-bottom: 5px;
}

input {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.error-msg {
  color: red;
  font-size: 13px;
  margin-top: 5px;
}

.errorInput {
  border: 1px solid red !important;
}

button {
  margin-top: 10px;
  width: 100%;
  padding: 10px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #4338ca;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>

