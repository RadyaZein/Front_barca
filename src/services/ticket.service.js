import api from "./api";

export const getTickets = async () => {
  try {
    const response = await api.get("/tickets");

    return response.data.data;
  } catch (error) {
    console.error("Gagal mengambil data tiket:", error);

    throw error;
  }
};