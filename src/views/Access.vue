<template>
  <div class="page">
    <div class="card">
      <h2>Room 911</h2>

      <div class="input-group">
        <label>Identificación:</label>
        <input
          type="text"
          v-model="identification"
          :class="{ errorInput: errors.identification }"
        />
        <p v-if="errors.identification" class="error-msg">{{ errors.identification }}</p>
      </div>

      <button @click="registerAttempt" :disabled="loading">
        {{ loading ? "Accedediendo..." : "Acceso" }}
      </button>

      <button @click="goToAdmin" class="admin-btn">
        Ingresar como Administrador
      </button>

      <p v-if="errors.general" class="error-msg" style="text-align:center;">
        {{ errors.general }}
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useRouter } from "vue-router";

export default {
  name: "EmployeeAccess",
  setup() {
    const router = useRouter();
    return { router };
  },
  data() {
    return {
      identification: "",
      errors: {
        identification: null,
        general: null,
      },
      loading: false,
    };
  },
  methods: {
    async registerAttempt() {
  // Reset errores
  this.errors.identification = null;
  this.errors.general = null;

  // Validaciones frontend
  if (!this.identification) {
    this.errors.identification = "La identificación es obligatoria.";
    return;
  }

  // Validar que solo sean números
  const onlyNumbers = /^[0-9]+$/;
  if (!onlyNumbers.test(this.identification)) {
    this.errors.identification = "Solo se permiten números en la identificación.";
    return;
  }

  this.loading = true;

  try {
    const response = await axios.post(
      "http://localhost:8081/api/access_attempts",
      {
        identification: this.identification,
      }
    );

    alert("Intento registrado correctamente");
    this.identification = "";
  } catch (error) {
    if (error.response) {
      this.errors.general = error.response.data.mensaje || "Error al registrar";
    } else {
      this.errors.general = "Error de conexión con el servidor";
    }
  } finally {
    this.loading = false;
  }
},
    goToAdmin() {
      this.router.push("/admin-login"); // Ajusta según tu ruta de login de admin
    },
  },
};
</script>

<style>
.error-msg {
  color: red;
  font-size: 13px;
  margin-top: 5px;
}

.errorInput {
  border: 1px solid red !important;
}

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
  display: flex;
  flex-direction: column;
  gap: 10px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.input-group {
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

button {
  padding: 10px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  width: 100%;
}

button:hover {
  background: #4338ca;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.admin-btn {
  background: #10b981;
}

.admin-btn:hover {
  background: #0f766e;
}
</style>
