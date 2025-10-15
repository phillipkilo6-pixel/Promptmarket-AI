import axios from "axios";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function signup(email, password) {
  try {
    const res = await axios.post(`${API}/auth/signup`, { email, password });
    // returns { token } if backend sends token — our backend returns token on signup
    return { success: true, token: res.data.token };
  } catch (err) {
    return { success: false, error: err.response?.data?.error || err.message };
  }
}

export async function login(email, password) {
  try {
    const res = await axios.post(`${API}/auth/login`, { email, password });
    return { success: true, token: res.data.token };
  } catch (err) {
    return { success: false, error: err.response?.data?.error || err.message };
  }
}
