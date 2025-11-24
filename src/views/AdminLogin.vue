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

      <button @click="handleLogin" :disabled="loading">
        {{ loading ? "Ingresando..." : "Ingresar" }}
      </button>

      <button @click="goBack" class="back-btn">Regresar al acceso</button>

      <p v-if="errors.general" class="error-msg" style="text-align:center;">
        {{ errors.general }}
      </p>
    </div>
  </div>
</template>

<script>
import { loginAdmin } from "../services/auth";

export default {
  name: "AdminLogin",
  data() {
    return {
      username: "",
      password: "",
      loading: false,
      errors: {
        username: null,
        password: null,
        general: null,
      },
    };
  },
  methods: {
    async handleLogin() {
      this.errors.username = null;
      this.errors.password = null;
      this.errors.general = null;

      if (!this.username) this.errors.username = "El usuario es obligatorio.";
      if (!this.password) this.errors.password = "La contraseña es obligatoria.";
      if (this.errors.username || this.errors.password) return;

      this.loading = true;

      try {
        const response = await loginAdmin(this.username, this.password);

        const token = response.data.data.token;
        if (!token) {
          this.errors.general = "No se recibió token del servidor";
          return;
        }

        localStorage.setItem("adminToken", token);
        this.$router.push("/admin-panel");
      } catch (error) {
        this.password = "";
        this.errors.general =
          error?.response?.data?.mensaje || error?.response?.data?.message || "Error en el login";
      } finally {
        this.loading = false;
      }
    },
    goBack() {
      this.$router.push("/"); // Redirige a la ruta de acceso de empleados
    },
  },
};
</script>

<style>
.back-btn {
  margin-top: 10px;
  width: 100%;
  padding: 10px;
  background: #6b7280;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.back-btn:hover {
  background: #4b5563;
}
</style>
