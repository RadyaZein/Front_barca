import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { register as registerService } from "../../services/auth.service";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.password || !formData.confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Validasi Gagal",
        text: "Semua kolom wajib diisi!",
        confirmButtonColor: "#A50044",
      });
      return;
    }

    if (formData.password.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Validasi Gagal",
        text: "Kata sandi (password) minimal terdiri dari 6 karakter!",
        confirmButtonColor: "#A50044",
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Validasi Gagal",
        text: "Konfirmasi kata sandi tidak cocok dengan kata sandi utama!",
        confirmButtonColor: "#A50044",
      });
      return;
    }

    try {
      setLoading(true);

      const { confirmPassword, ...registerData } = formData;

      const response = await registerService(registerData);

      if (response && response.status === 201) {
        await Swal.fire({
          icon: "success",
          title: "Registrasi Berhasil",
          text: "Akun Anda sukses dibuat! Silakan masuk menggunakan akun baru Anda.",
          confirmButtonColor: "#A50044",
        });

        navigate("/login");
      } else {
        throw new Error(response.message || "Gagal melakukan registrasi.");
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || "Failed to load match data.";
      
      Swal.fire({
        icon: "error",
        title: "Registrasi Gagal",
        text: errorMsg,
        confirmButtonColor: "#A50044",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
        {}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-barca-primary via-barca-accent to-barca-secondary"></div>

        {}
        <div className="text-center">
          <div className="w-16 h-16 bg-barca-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md shadow-barca-accent/20">
            <span className="text-barca-primary font-black text-2xl">B</span>
          </div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">
            Buat Akun <span className="text-barca-primary">Barca</span><span className="text-barca-accent">TiX</span>
          </h2>
          <p className="mt-2 text-sm text-gray-500 font-medium">
            Daftarkan diri Anda untuk mulai membeli tiket laga FC Barcelona
          </p>
        </div>

        {}
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                Nama Lengkap
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-barca-primary focus:border-transparent text-sm transition-all duration-300"
                placeholder="John Doe"
              />
            </div>

            {}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                Alamat Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-barca-primary focus:border-transparent text-sm transition-all duration-300"
                placeholder="nama@email.com"
              />
            </div>

            {}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                Kata Sandi (Min. 6 Karakter)
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-barca-primary focus:border-transparent text-sm transition-all duration-300"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
              />
            </div>

            {}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                Konfirmasi Kata Sandi
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-barca-primary focus:border-transparent text-sm transition-all duration-300"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
              />
            </div>
          </div>

          {}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-barca-primary hover:bg-barca-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-barca-primary transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Loading..." : "Daftar Akun"}
            </button>
          </div>
        </form>

        {}
        <div className="text-center text-sm text-gray-500 mt-4">
          Sudah memiliki akun?{" "}
          <Link to="/login" className="font-bold text-barca-primary hover:text-barca-secondary transition-colors duration-300">
            Masuk ke Akun
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
