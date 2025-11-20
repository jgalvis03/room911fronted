import { createRouter, createWebHistory } from "vue-router";
import EmployeeAccess from "../views/Access.vue";
import AdminLogin from "../views/AdminLogin.vue";

const routes = [
  {
  path: "/admin-panel",
  name: "AdminPanel",
  component: () => import("../views/AdminPanel.vue"),
  // Puedes añadir meta para protección luego
  },
  {
    path: "/",             // <--- ruta inicial
    name: "EmployeeAccess",
    component: EmployeeAccess,
  },
  {
    path: "/admin-login",
    name: "AdminLogin",
    component: AdminLogin,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
