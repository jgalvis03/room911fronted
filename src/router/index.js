import { createRouter, createWebHistory } from "vue-router";
import EmployeeAccess from "../views/Access.vue";
import AdminLogin from "../views/AdminLogin.vue";

const routes = [
  {
    path: "/admin-panel",
    name: "AdminPanel",
    component: () => import("../views/AdminPanel.vue"),
    meta: { requiresAuth: true }, // ruta protegida
  },
  {
    path: "/",             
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

// Guard global
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("adminToken"); // mismo nombre que en login

  if (to.meta.requiresAuth && !token) {
    next("/admin-login"); // no autorizado
  } else if ((to.path === "/admin-login" || to.path === "/") && token) {
    next("/admin-panel"); // evitar volver al login
  } else {
    next();
  }
});

export default router;

