import api from "./api";

export const getMatches = async () => {
  const response = await api.get("/matches");

  return response.data.data;
};

export const getMatchById = async (id) => {
  const response = await api.get(`/matches/${id}`);

  return response.data.data;
};

export const createMatch = async (formData) => {
  const response = await api.post(
    "/matches",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const updateMatch = async (id, formData) => {
  const response = await api.put(
    `/matches/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const deleteMatch = async (id) => {
  const response = await api.delete(`/matches/${id}`);

  return response.data;
};