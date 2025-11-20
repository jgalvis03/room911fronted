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

    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "UploadCsv",
  data() {
    return {
      file: null,
      departmentId: "",
      departments: [],
      message: ""
    };
  },
  methods: {
    onFileChange(event) {
      this.file = event.target.files[0];
    },

    async uploadCsv() {
      if (!this.file || !this.departmentId) {
        this.message = "Debes seleccionar departamento y archivo.";
        return;
      }

      const formData = new FormData();
      formData.append("file", this.file);

      try {
        const res = await axios.post(
  `http://localhost:8081/api/departamento/${this.departmentId}/employees/upload-csv`,
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }
);

        this.message = res.data.mensaje;
      } catch (error) {
        this.message = "Error subiendo archivo.";
      }
    },

    async cargarDepartamentos() {
      try {
        const res = await axios.get("http://localhost:8081/api/departamentos");
        this.departments = res.data.data;
      } catch (error) {
        console.error("Error cargando departamentos:", error);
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
  padding: 20px;
  border: 1px solid #555;
  border-radius: 8px;
  background: #b4b4b4ff;
  color: white;
  width: 400px;
}
input, select, button {
  margin-top: 10px;
  display: block;
}
button {
  background: #2979ff;
  border: none;
  padding: 10px;
  color: white;
  cursor: pointer;
}
button:hover {
  background: #125ecc;
}
</style>
