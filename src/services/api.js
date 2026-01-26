import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const warmupApi = () => {
  return api.get("/health");
};

export const predictStudentPerformance = async (payload) => {
  try {
    const response = await api.post("/predict", payload);
    return response.data;
  } catch (err) {
    throw new Error("Server is warming up. Please try again in a moment.");
  }
};
