import axios from "axios";

const api_url = "http://localhost:5000/api"; // adjust if backend URL differs

const API = axios.create({
  baseURL: api_url,
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

/* AUTH */
export const register_user = (userdata) => API.post("/auth/register", userdata);
export const login_user = (userdata) => API.post("/auth/login", userdata);
export const getProfile = () => API.get("/auth/me");
export const updateProfile = (token, userData) => {
  return API.put("/auth/update", userData);
};

/* REQUESTS */
export const createBloodRequest = (data) => API.post("/requests", data);
export const getMyRequests = () => API.get("/requests");

/* DONATIONS */
export const addDonation = (data) => API.post("/donations", data);
export const getMyDonations = () => API.get("/donations");

/* ADMIN */
export const adminGetRequests = () => API.get("/admin/requests");
export const adminUpdateRequest = (id, status) =>
  API.put(`/admin/requests/${id}`, { status });
export const adminGetDonors = () => API.get("/admin/donors");
export const adminGetPatients = () => API.get("/admin/patients");
export const adminGetDonations = () => API.get("/admin/donations");
export const adminGetStock = () => API.get("/admin/stock");

export default API;
