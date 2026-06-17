import api from "./api";


export const register = async (data) => {
  try {
    const response = await api.post("/auth/register", data);
    return response.data;
  } catch (error) {
    console.error("Gagal melakukan registrasi:", error);
    throw error;
  }
};

export const login = async (data) => {
  try {
    const response = await api.post("/auth/login", data);
    return response.data;
  } catch (error) {
    console.error("Gagal melakukan login:", error);
    throw error;
  }
};
