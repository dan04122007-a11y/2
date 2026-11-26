import axios from "axios";

// Bài 13 – Call API: tạo một axios instance dùng chung
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001",
  timeout: 8000,
});

export default api;
