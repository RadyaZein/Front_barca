import api from "./api";

export const getDashboardStats = async () => {
  try {
    const response = await api.get(
      "/admin/dashboard"
    );

    return response.data.data;
  } catch (error) {
    console.error(
      "Gagal mengambil dashboard:",
      error
    );

    throw error;
  }
};