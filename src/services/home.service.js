import api from "./api";


export const getCountdown = async () => {
  try {
    const response = await api.get("/matches");

    const matches = response.data.data;

    const upcomingMatches = matches.filter(
      (match) => match.status === "upcoming"
    );

    upcomingMatches.sort((a, b) => {
      const dateA = new Date(`${a.match_date}T${a.match_time}`);
      const dateB = new Date(`${b.match_date}T${b.match_time}`);
      return dateA - dateB;
    });

    return upcomingMatches.length > 0 ? upcomingMatches[0] : null;
  } catch (error) {
    console.error("Gagal mengambil data countdown:", error);
    throw error;
  }
};

export const getUpcomingMatches = async () => {
  try {
    const response = await api.get("/matches");

    const matches = response.data.data;

    const upcomingMatches = matches.filter(
      (match) => match.status === "upcoming"
    );

    upcomingMatches.sort((a, b) => {
      const dateA = new Date(`${a.match_date}T${a.match_time}`);
      const dateB = new Date(`${b.match_date}T${b.match_time}`);
      return dateA - dateB;
    });

    return upcomingMatches;
  } catch (error) {
    console.error("Gagal mengambil data upcoming matches:", error);
    throw error;
  }
};
