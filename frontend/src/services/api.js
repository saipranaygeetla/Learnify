// src/services/api.js
import axios from "axios";

const hostname = window.location.hostname;

// Detect docker environment
let backendHost =
  hostname === "localhost"
    ? "http://localhost:8080/api"
    : "http://learnify-backend:8080/api";

const API_BASE = import.meta.env.VITE_API_BASE_URL || backendHost;

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});


// Attach JWT before each request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* --------------------------
   Domain APIs
---------------------------*/
export const DomainAPI = {
  list: () => api.get("/domains"),
  get: (id) => api.get(`/domains/${id}`),
  modules: (domainId) => api.get(`/modules/by-domain/${domainId}`),
};

/* --------------------------
   Module → Lessons
---------------------------*/
export const LessonsAPI = {
  listByModule: (moduleId) => api.get(`/modules/${moduleId}/lessons`),
  getOne: (lessonId) => api.get(`/lessons/${lessonId}`),
};

/* --------------------------
   Learning Path (Subtopics)
---------------------------*/
export const SubtopicAPI = {
  list: (domainId) => api.get(`/learn/${domainId}/subtopics`),
  get: (id) => api.get(`/learn/subtopics/${id}`),
};

/* --------------------------
   Practice Questions
---------------------------*/
export const PracticeAPI = {
  list: (subtopicId) => api.get(`/learn/subtopics/${subtopicId}/practice`),
};

/* --------------------------
   Coding Questions + Code Runner
---------------------------*/
export const CodingAPI = {
  list: (subtopicId) => api.get(`/learn/subtopics/${subtopicId}/coding`),
  run: (body) => api.post("/code/submit", body),
};

/* --------------------------
   Progress API
---------------------------*/
export const ProgressAPI = {
  lessonCompleted: (userId, lessonId) =>
    api.post("/progress", { userId, lessonId, status: "completed" }),

  userProgress: (userId) => api.get(`/progress/${userId}`),
};

/* --------------------------
   Auth
---------------------------*/
export const AuthAPI = {
  login: (body) => api.post("/auth/login", body),
  register: (body) => api.post("/auth/register", body),
};

/* --------------------------
   Users
---------------------------*/
export const UserAPI = {
  get: (id) => api.get(`/users/${id}`),
  update: (id, body) => api.put(`/users/${id}`, body),
  changePassword: (id, body) =>
    api.post(`/users/${id}/change-password`, body),
  uploadAvatar: (id, formData) =>
    api.post(`/users/${id}/avatar`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

export default api;
