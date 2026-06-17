import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";

import {
  getTeams,
  createTeam,
  deleteTeam,
  updateTeam,
} from "../../services/team.service";

const Teams = () => {
  const [teams, setTeams] = useState([]);

  const [loading, setLoading] = useState(true);

  const [teamName, setTeamName] = useState("");

  const [teamLogo, setTeamLogo] = useState(null);

const [editingTeam, setEditingTeam] = useState(null);

const [editName, setEditName] = useState("");

const [editLogo, setEditLogo] = useState(null);

  const fetchTeams = async () => {
    try {
      setLoading(true);

      const data = await getTeams();

      setTeams(data);
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal mengambil data team",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!teamName || !teamLogo) {
      return Swal.fire(
        "Validasi",
        "Nama dan logo wajib diisi",
        "warning"
      );
    }

    try {
      const formData = new FormData();

      formData.append("name", teamName);

      formData.append("logo", teamLogo);

      await createTeam(formData);

      Swal.fire(
        "Berhasil",
        "Team berhasil dibuat",
        "success"
      );

      setTeamName("");

      setTeamLogo(null);

      fetchTeams();
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal membuat team",
        "error"
      );
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Team?",
      text: "Data tidak dapat dikembalikan",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    try {
      await deleteTeam(id);

      Swal.fire(
        "Berhasil",
        "Team berhasil dihapus",
        "success"
      );

      fetchTeams();
    } catch (error) {
      console.error(error);

      Swal.fire(
        "Error",
        "Gagal menghapus team",
        "error"
      );
    }
  };

const handleOpenEdit = (team) => {
  setEditingTeam(team);

  setEditName(team.name);

  setEditLogo(null);
};

const handleUpdate = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("name", editName);

    if (editLogo) {
      formData.append("logo", editLogo);
    }

    await updateTeam(
      editingTeam.id,
      formData
    );

    Swal.fire(
      "Berhasil",
      "Team berhasil diupdate",
      "success"
    );

    setEditingTeam(null);

    fetchTeams();
  } catch (error) {
    console.error(error);

    Swal.fire(
      "Error",
      "Gagal mengupdate team",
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

        <h1 className="text-4xl font-black text-barca-primary mb-8">
          Manage Teams
        </h1>

        {}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-md mb-10"
        >
          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Nama Team"
              value={teamName}
              onChange={(e) =>
                setTeamName(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="file"
              onChange={(e) =>
                setTeamLogo(e.target.files[0])
              }
              className="border p-3 rounded-xl"
            />

          </div>

          <button
            type="submit"
            className="mt-4 bg-barca-primary text-white px-6 py-3 rounded-xl font-bold"
          >
            Tambah Team
          </button>
        </form>

        {}
{editingTeam && (
  <form
    onSubmit={handleUpdate}
    className="bg-yellow-50 border border-yellow-300 p-6 rounded-2xl shadow-md mb-10"
  >
    <h2 className="text-2xl font-bold mb-4">
      Edit Team
    </h2>

    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="text"
        value={editName}
        onChange={(e) =>
          setEditName(e.target.value)
        }
        className="border p-3 rounded-xl"
      />

      <input
        type="file"
        onChange={(e) =>
          setEditLogo(e.target.files[0])
        }
        className="border p-3 rounded-xl"
      />

    </div>

    <div className="flex gap-3 mt-4">

      <button
        type="submit"
        className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold"
      >
        Update Team
      </button>

      <button
        type="button"
        onClick={() =>
          setEditingTeam(null)
        }
        className="bg-gray-500 text-white px-6 py-3 rounded-xl font-bold"
      >
        Batal
      </button>

    </div>
  </form>
)}

        {}
        <div className="grid md:grid-cols-3 gap-6">

          {teams.map((team) => (
            <div
              key={team.id}
              className="bg-white rounded-2xl shadow-md p-5"
            >
              <img
                src={team.logo}
                alt={team.name}
                className="w-28 h-28 object-contain mx-auto"
              />

              <h2 className="font-bold text-center mt-4">
                {team.name}
              </h2>

             <div className="flex gap-2 mt-4">

  <button
    onClick={() =>
      handleOpenEdit(team)
    }
    className="flex-1 bg-blue-500 text-white py-2 rounded-xl"
  >
    Edit
  </button>

  <button
    onClick={() =>
      handleDelete(team.id)
    }
    className="flex-1 bg-red-500 text-white py-2 rounded-xl"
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

export default Teams;