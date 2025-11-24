import api from "../api/api";

export async function loginAdmin(username, password) {
  return api.post("/login", { username, password });
}
