import axios from "axios";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function fetchPrompts() {
  const res = await axios.get(`${API}/prompts`);
  return res.data;
}

export async function createPrompt(payload, token) {
  const res = await axios.post(`${API}/prompts`, payload, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}

export async function deletePrompt(id, token) {
  const res = await axios.delete(`${API}/prompts/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}
