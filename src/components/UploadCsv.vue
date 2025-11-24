<template>
  <div class="upload-container">
    <h2>Subir empleados por CSV</h2>

    <form @submit.prevent="uploadCsv">
      <label>Selecciona un departamento:</label>
      <select v-model="departmentId" required>
        <option disabled value="">-- Selecciona --</option>
        <option v-for="dept in departments" :key="dept.ID" :value="dept.ID">
          {{ dept.Name }}
        </option>
      </select>

      <label>Selecciona archivo CSV:</label>
      <input type="file" accept=".csv" @change="onFileChange" required />

      <button type="submit">Cargar CSV</button>
    </form>

    <p v-if="message" :class="messageType">{{ message }}</p>
  </div>
</template>

<script>
import api from "../api/api";

export default {
  name: "UploadCsv",
  data() {
    return {
      file: null,
      departmentId: "",
      departments: [],
      message: "",
      messageType: "", // success o error
    };
  },
  methods: {
    onFileChange(event) {
      this.file = event.target.files[0];
    },

    async uploadCsv() {
      if (!this.file || !this.departmentId) {
        this.message = "Debes seleccionar departamento y archivo.";
        this.messageType = "error";
        return;
      }

      const formData = new FormData();
      formData.append("file", this.file);

      try {
        const res = await api.post(
          `/departamentos/${this.departmentId}/empleados/upload-csv`,
          formData
        );

        this.message = res.data.mensaje || "Archivo cargado correctamente.";
        this.messageType = "success";
      } catch (error) {
        if (error.response) {
          // Error del servidor o autenticación
          if (error.response.status === 401) {
            this.message = "No autorizado. Por favor inicia sesión nuevamente.";
          } else {
            this.message = error.response.data.mensaje || "Error subiendo archivo.";
          }
        } else {
          this.message = "Error de conexión con el servidor.";
        }
        this.messageType = "error";
        console.error(error);
      }
    },

    async cargarDepartamentos() {
      try {
        const res = await api.get("/departamentos");
        this.departments = res.data.data || [];
      } catch (error) {
        console.error("Error cargando departamentos:", error);
        this.message = "No se pudieron cargar los departamentos.";
        this.messageType = "error";
      }
    },
  },

  mounted() {
    this.cargarDepartamentos();
  },
};
</script>

<style scoped>
.upload-container {
  padding: 25px;
  border-radius: 10px;
  background: #f5f5f5;
  width: 420px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

h2 {
  margin-bottom: 20px;
  font-size: 22px;
  color: #1f2937;
}

label {
  display: block;
  margin-top: 12px;
  font-weight: 600;
  color: #374151;
}

input, select {
  width: 100%;
  padding: 10px;
  margin-top: 6px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
}

button {
  margin-top: 15px;
  width: 100%;
  background: #2563eb;
  color: white;
  font-weight: 600;
  padding: 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background: #1d4ed8;
}

p.success {
  margin-top: 15px;
  color: #16a34a;
  font-weight: 600;
}

p.error {
  margin-top: 15px;
  color: #b91c1c;
  font-weight: 600;
}
</style>
