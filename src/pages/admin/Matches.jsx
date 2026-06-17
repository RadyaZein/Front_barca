import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";

import { getTeams } from "../../services/team.service";

import {
  getMatches,
  createMatch,
  updateMatch,
  deleteMatch,
} from "../../services/match.service";

const Matches = () => {
  const [matches, setMatches] = useState([]);

  const [teams, setTeams] = useState([]);

  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);

  const [banner, setBanner] = useState(null);

  const [formData, setFormData] = useState({
    opponent_team_id: "",
    stadium_name: "",
    match_date: "",
    match_time: "",
  });

  const fetchMatches = async () => {
    try {
      setLoading(true);

      const data = await getMatches();

      setMatches(data);
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal mengambil data match",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchTeams = async () => {
    try {
      const data = await getTeams();

      setTeams(data);
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal mengambil data team",
        "error"
      );
    }
  };

  useEffect(() => {
    fetchMatches();
    fetchTeams();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();

      payload.append(
        "opponent_team_id",
        formData.opponent_team_id
      );

      payload.append(
        "stadium_name",
        formData.stadium_name
      );

      payload.append(
        "match_date",
        formData.match_date
      );

      payload.append(
        "match_time",
        formData.match_time
      );

      if (banner) {
        payload.append("banner", banner);
      }

      if (editingId) {
        await updateMatch(editingId, payload);

        Swal.fire(
          "Berhasil",
          "Match berhasil diupdate",
          "success"
        );
      } else {
        await createMatch(payload);

        Swal.fire(
          "Berhasil",
          "Match berhasil dibuat",
          "success"
        );
      }

      setEditingId(null);

      setBanner(null);

      setFormData({
        opponent_team_id: "",
        stadium_name: "",
        match_date: "",
        match_time: "",
      });

      fetchMatches();
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal menyimpan match",
        "error"
      );
    }
  };

  const handleEdit = (match) => {
    setEditingId(match.id);

    setFormData({
      opponent_team_id: match.opponent.id,
      stadium_name: match.stadium_name,
      match_date: match.match_date,
      match_time: match.match_time,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Match?",
      text: "Data tidak dapat dikembalikan",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteMatch(id);

      Swal.fire(
        "Berhasil",
        "Match berhasil dihapus",
        "success"
      );

      fetchMatches();
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal menghapus match",
        "error"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {}
        <h1 className="text-4xl font-black text-barca-primary mb-8">
          Manage Matches
        </h1>

        {}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-md mb-10"
        >
          <div className="grid md:grid-cols-2 gap-4">

            {}
            <select
              name="opponent_team_id"
              value={formData.opponent_team_id}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            >
              <option value="">
                Pilih Team Lawan
              </option>

              {teams.map((team) => (
                <option
                  key={team.id}
                  value={team.id}
                >
                  {team.name}
                </option>
              ))}
            </select>

            {}
            <input
              type="text"
              name="stadium_name"
              placeholder="Nama Stadion"
              value={formData.stadium_name}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            {}
            <input
              type="date"
              name="match_date"
              value={formData.match_date}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            {}
            <input
              type="time"
              name="match_time"
              value={formData.match_time}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            {}
            <input
              type="file"
              onChange={(e) =>
                setBanner(e.target.files[0])
              }
              className="border p-3 rounded-xl"
            />

          </div>

          <button
            type="submit"
            className="mt-4 bg-barca-primary text-white px-6 py-3 rounded-xl font-bold"
          >
            {editingId
              ? "Update Match"
              : "Tambah Match"}
          </button>
        </form>

        {}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              {}
              <img
                src={match.banner}
                alt={match.opponent.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">

                <h2 className="font-bold text-xl">
                  FC Barcelona
                </h2>

                <p className="text-gray-500">
                  vs {match.opponent.name}
                </p>

                <p className="mt-3 text-sm">
                  {match.match_date}
                </p>

                <p className="text-sm">
                  {match.match_time}
                </p>

                {}
                <button
                  onClick={() =>
                    handleEdit(match)
                  }
                  className="w-full mt-4 bg-yellow-500 text-white py-2 rounded-xl"
                >
                  Edit
                </button>

                {}
                <button
                  onClick={() =>
                    handleDelete(match.id)
                  }
                  className="w-full mt-2 bg-red-500 text-white py-2 rounded-xl"
                >
                  Hapus
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Matches;