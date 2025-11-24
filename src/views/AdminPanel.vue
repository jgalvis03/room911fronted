<template>
  <div class="admin-container">
    <aside class="sidebar">
      <h2>Panel Admin</h2>
      <nav>
        <ul>
          <li @click="currentView = 'AccessAttempts'">Intentos de acceso</li>
          <li @click="currentView = 'RegisterEmployee'">Registrar empleado</li>
          <li @click="currentView = 'UploadCsv'">Carga masiva CSV</li>
          <li @click="currentView = 'ListEmployees'">Todos los empleados</li>
          <li @click="currentView = 'ListDepartments'">Departamentos</li>
          <li @click="currentView = 'CreateDepartment'">Registrar departamento</li>
          <li @click="currentView = 'CreateAdmin'">Registrar administrador</li> 
          <li @click="logout">Cerrar sesión</li>
        </ul>
      </nav>
    </aside>
    <main class="content">
      <component :is="currentView"></component>
    </main>
  </div>
</template>

<script>
import CreateDepartment from "../components/CreateDepartment.vue";
import AccessAttempts from "../components/AccessAttempts.vue";
import RegisterEmployee from "../components/CreateEmployee.vue";
import CreateAdmin from "../components/CreateAdmin.vue"; // NUEVO
import ListEmployees from "../components/ListEmployees.vue";
import UploadCsv from "../components/UploadCsv.vue";
import ListDepartments from "../components/ListDepartments.vue";

export default {
  name: "AdminPanel",
  components: {
    AccessAttempts,
    RegisterEmployee,
    CreateAdmin,
    ListEmployees,
    UploadCsv,
    ListDepartments,
    CreateDepartment
  },
  data() {
    return {
      currentView: "AccessAttempts",
    };
  },
  methods: {
    logout() {
      localStorage.removeItem("adminToken");
      this.$router.push("/");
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
