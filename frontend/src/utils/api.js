import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

// Injecter le token automatiquement
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("senelearn_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Rediriger vers /connexion si 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("senelearn_token");
      localStorage.removeItem("senelearn_user");
      window.location.href = "/connexion";
    }
    return Promise.reject(err);
  }
);

export default api;
