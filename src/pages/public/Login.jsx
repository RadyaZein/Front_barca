import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../contexts/AuthContext";
import { login as loginService } from "../../services/auth.service";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { login: contextLogin } = useContext(AuthContext);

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

    if (!formData.email.trim() || !formData.password) {
      Swal.fire({
        icon: "warning",
        title: "Validasi Gagal",
        text: "Email dan Password wajib diisi!",
        confirmButtonColor: "#A50044",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await loginService(formData);

      if (response && response.status === 200) {
        const { user, token } = response.data;

        contextLogin(user, token);

      await Swal.fire({
          icon: "success",
          title: "Login Berhasil",
          text: `Selamat datang kembali, ${user.name}!`,
          timer: 2000,
          showConfirmButton: false,
        });

        if (user.role === "admin") {
          navigate("/");
        } else {
          navigate("/");
        }
      } else {
        throw new Error(response.message || "Terjadi kesalahan sistem.");
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || "Failed to load match data.";
      
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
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
            Masuk ke <span className="text-barca-primary">Barca</span><span className="text-barca-accent">TiX</span>
          </h2>
          <p className="mt-2 text-sm text-gray-500 font-medium">
            Gunakan akun BarcaTiX Anda untuk memesan tiket
          </p>
        </div>

        {}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                Alamat Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className="appearance-none rounded-xl relative block w-full px-4 py-3.5 border border-gray-200 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-barca-primary focus:border-transparent text-sm transition-all duration-300"
                placeholder="nama@email.com"
              />
            </div>

            {}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                Kata Sandi (Password)
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                className="appearance-none rounded-xl relative block w-full px-4 py-3.5 border border-gray-200 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-barca-primary focus:border-transparent text-sm transition-all duration-300"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
              />
            </div>
          </div>

          {}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-barca-primary hover:bg-barca-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-barca-primary transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Loading..." : "Masuk Sekarang"}
            </button>
          </div>
        </form>

        {}
        <div className="text-center text-sm text-gray-500 mt-4">
          Belum memiliki akun?{" "}
          <Link to="/register" className="font-bold text-barca-primary hover:text-barca-secondary transition-colors duration-300">
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
