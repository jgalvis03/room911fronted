<template>
  <div class="admin-container">
    <!-- Menú lateral -->
    <aside class="sidebar">
      <h2>Panel Admin</h2>
      <nav>
        <ul>
          <li @click="currentView = 'AccessAttempts'">Intentos de acceso</li>
          <li @click="currentView = 'RegisterEmployee'">Registrar empleado</li>
          <li @click="currentView = 'UploadCsv'">Carga masiva CSV</li>
          <li @click="currentView = 'ListEmployees'">Todos los empleados</li>
          <li @click="currentView = 'ListDepartments'">Departamentos</li>
          <li @click="logout">Cerrar sesión</li>
        </ul>
      </nav>
    </aside>

    <!-- Área de contenido -->
    <main class="content">
      <!-- Aquí se carga dinámicamente el componente según currentView -->
      <component :is="currentView"></component>
    </main>
  </div>
</template>

<script>
// Importa los componentes que tendrás
import AccessAttempts from "../components/AccessAttempts.vue";
import RegisterEmployee from "../components/CreateEmployee.vue";
import ListEmployees from "../components/ListEmployees.vue";
import UploadCsv from "../components/UploadCsv.vue"
import ListDepartments from "../components/ListDepartments.vue";

export default {
  name: "AdminPanel",
  components: {
    AccessAttempts,
    RegisterEmployee,
    ListEmployees,
    UploadCsv,
    ListDepartments,
  },
  data() {
    return {
      currentView: "AccessAttempts", // vista inicial
    };
  },
  methods: {
    logout() {
      localStorage.removeItem("adminToken");
      this.$router.push("/admin-login");
    },
  },
};
</script>

<style>
.admin-container {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  background-color: #000000ff;
  color: white;
  padding: 20px;
}

.sidebar h2 {
  text-align: center;
  margin-bottom: 20px;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  padding: 10px;
  margin-bottom: 5px;
  cursor: pointer;
  border-radius: 6px;
}

.sidebar li:hover {
  background-color: #4338ca;
}

.content {
  flex: 1;
  padding: 20px;
  background-color: #f2f2f2;
}
</style>
