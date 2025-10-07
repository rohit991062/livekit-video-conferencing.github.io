import axios from "axios";
import { auth } from "../firebase"; // ✅ adjust path as needed
import "firebase/auth";

// ---- Config ----
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const ACCESS_TOKEN_KEY = "accessToken_backup";

// ---- In-memory token ----
let accessTokenMemory = null;

// ---- Token Management ----
export function setAccessToken(token) {
  accessTokenMemory = token;
  if (token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
}

export function getAccessToken() {
  if (accessTokenMemory) return accessTokenMemory;
  const ls = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (ls) accessTokenMemory = ls;
  return accessTokenMemory;
}

export function clearSession() {
  setAccessToken(null);
}

// ---- Firebase Token Refresh ----
export async function refreshFirebaseToken() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  const token = await user.getIdToken();
  setAccessToken(token);
  return token;
}


// ---- Axios Instance ----
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
  timeout: 20000,
});

// ---- Request Interceptor ----
api.interceptors.request.use(async (config) => {
  let token = getAccessToken();
  if (!token) {
    token = await refreshFirebaseToken();
  }
  if (token) {
    config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` };
  }
  return config;
});

// ---- Response Interceptor ----
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if ([401, 403].includes(error?.response?.status)) {
      clearSession();
      // Optional: redirect to login
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

//
// ------------ Modular API Wrappers ------------
//

// 🔐 Auth API
export const AuthAPI = {
  me: async () => (await api.get("/auth/me")).data,
  logout: async () => {
    await api.post("/auth/logout");
    clearSession();
  },
};

// 👤 User/Profile
export const UserAPI = {
  myProfile: async () => (await api.get("/users/me")).data,
  updateProfile: async (payload) => (await api.put("/users/me", payload)).data,
};

// 🖼️ Media (Cloudinary)
export const MediaAPI = {
  upload: async (formData) =>
    (
      await api.post("/cloudinary/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
    ).data,
};

// 💳 Wallet
export const WalletAPI = {
  balance: async () => (await api.get("/wallet/balance")).data,
  transactions: async () => (await api.get("/wallet/transactions")).data,
  startWithdrawal: async (amount) => (await api.post("/withdraw/start", { amount })).data,
  confirmWithdrawalOtp: async (challengeId, otp) =>
    (await api.post("/withdraw/confirm", { challengeId, otp })).data,
};

// 🧑‍🏫 Sessions (Firestore + LiveKit)
export const SessionAPI = {
  create: async (payload) => (await api.post("/sessions/create-classroom", payload)).data,
  join: async (payload) => (await api.post("/sessions/join-classroom", payload)).data,
  mine: async () => (await api.get("/sessions/mine")).data,
};


// 🎓 Mentor Onboarding
export const MentorAPI = {
  onboardingStatus: async () => (await api.get("/mentor/status")).data,
  submitApplication: async (payload) => (await api.post("/mentor/apply", payload)).data,
  uploadTeachingVideo: async (formData) =>
    (
      await api.post("/mentor/video", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
    ).data,
};

// 🔁 Skill Exchange Requests
export const RequestAPI = {
  myRequests: async () => (await api.get("/requests/mine")).data,
  createRequest: async (payload) => (await api.post("/requests/create", payload)).data,
  updateRequest: async (id, payload) => (await api.put(`/requests/${id}`, payload)).data,
  cancelRequest: async (id) => (await api.delete(`/requests/${id}`)).data,
};

export default api;
