import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const getLogs = async () => {
  const res = await axios.get(`${API_BASE_URL}/api/log`);
  return Array.isArray(res.data) ? res.data : [];
};

export const getUsers = async () => {
  const res = await axios.get(`${API_BASE_URL}/api/user`);
  return Array.isArray(res.data) ? res.data : [];
};
