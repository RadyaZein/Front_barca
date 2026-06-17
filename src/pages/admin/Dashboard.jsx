import React, { useEffect, useState } from "react";

import {
  FaUsers,
  FaFutbol,
  FaTicketAlt,
  FaTrophy,
} from "react-icons/fa";

import { getDashboardStats } from "../../services/admin.service";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const data = await getDashboardStats();

      setStats(data);
    } catch (err) {
      console.error(err);

      setError("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-barca-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-red-500 font-semibold">
          {error}
        </p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-100 p-6">

      {}
      <div className="bg-gradient-to-r from-barca-primary to-barca-secondary rounded-3xl p-8 text-white shadow-xl mb-8">
        <h1 className="text-4xl font-black mb-2">
          Dashboard Admin BarcaTiX
        </h1>

        <p className="text-white/80">
          Kelola pertandingan, tim lawan, tiket dan transaksi
          dari satu dashboard.
        </p>
      </div>

      {}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {}
        <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Users
              </p>

              <h2 className="text-4xl font-black text-barca-primary mt-2">
                {stats?.total_users || 0}
              </h2>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
              <FaUsers className="text-3xl text-blue-500" />
            </div>

          </div>
        </div>

        {}
        <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Teams
              </p>

              <h2 className="text-4xl font-black text-barca-primary mt-2">
                {stats?.total_teams || 0}
              </h2>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center">
              <FaTrophy className="text-3xl text-yellow-500" />
            </div>

          </div>
        </div>

        {}
        <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Matches
              </p>

              <h2 className="text-4xl font-black text-barca-primary mt-2">
                {stats?.total_matches || 0}
              </h2>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
              <FaFutbol className="text-3xl text-green-500" />
            </div>

          </div>
        </div>

        {}
        <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Orders
              </p>

              <h2 className="text-4xl font-black text-barca-primary mt-2">
                {stats?.total_orders || 0}
              </h2>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
              <FaTicketAlt className="text-3xl text-red-500" />
            </div>

          </div>
        </div>

      </div>

      {}
      <div className="mt-10 bg-white rounded-3xl shadow-md p-8">

        <h3 className="text-2xl font-black text-barca-primary mb-3">
          Selamat Datang Admin BarcaTiX 👋
        </h3>

        <p className="text-gray-600 leading-relaxed">
          Dashboard ini digunakan untuk mengelola seluruh
          aktivitas sistem BarcaTiX mulai dari Team,
          Match, Ticket, hingga transaksi pemesanan tiket.
        </p>

      </div>

    </section>
  );
};

export default Dashboard;