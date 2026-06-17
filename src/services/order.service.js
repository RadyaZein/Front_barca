import api from "./api";


export const createOrder = async (payload) => {
  try {
    const response = await api.post("/orders", payload);

    return response;
  } catch (error) {
    console.error("Gagal membuat pesanan:", error);

    throw error;
  }
};