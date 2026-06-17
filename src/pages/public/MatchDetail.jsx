import React, {
  useContext,
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { AuthContext } from "../../contexts/AuthContext";

import { getMatchById } from "../../services/match.service";



const MatchDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { isAuthenticated } =
  useContext(AuthContext);

  const [match, setMatch] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchMatch = async () => {
    try {
      setLoading(true);

      const data = await getMatchById(id);

      setMatch(data);
    } catch (err) {
      console.error(err);

      setError("Failed to load match detail.");
    } finally {
      setLoading(false);
    }
  };

      const handleCheckout = (stand) => {

        if (!isAuthenticated) {
          navigate("/login");

          return;
        }

        navigate("/checkout", {
          state: {
            match,
            stand,
          },
        });
      };

  useEffect(() => {
    fetchMatch();
  }, [id]);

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

  if (!match) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>Match tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 min-h-screen pb-10">

      {}
      <div className="relative h-[350px] overflow-hidden">
        <img
          src={match.banner}
          alt={match.opponent?.name}
          className="w-full h-full object-cover"
        />

        {}
        <div className="absolute inset-0 bg-black/60"></div>

        {}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">

          <h1 className="text-4xl md:text-6xl font-black mb-3">
            FC Barcelona
          </h1>

          <p className="text-2xl md:text-3xl font-bold mb-4">
            VS {match.opponent?.name}
          </p>

          <p className="text-lg">
            {match.stadium_name}
          </p>
        </div>
      </div>

      {}
      <div className="max-w-6xl mx-auto px-4 mt-10">

        {}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">

          <h2 className="text-2xl font-bold text-barca-primary mb-4">
            Informasi Pertandingan
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <div>
              <p className="text-gray-500 text-sm">
                Tanggal
              </p>

              <p className="font-bold">
                {match.match_date}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                Waktu
              </p>

              <p className="font-bold">
                {match.match_time}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                Stadion
              </p>

              <p className="font-bold">
                {match.stadium_name}
              </p>
            </div>

          </div>
        </div>

        {}
        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-2xl font-bold text-barca-primary mb-6">
            Pilihan Stand
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            {match.match_stands.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-5 hover:border-barca-primary transition"
              >
                <h3 className="text-lg font-bold mb-2">
                  {item.stand.name}
                </h3>

                <p className="text-gray-500 mb-2">
                  {item.stand.category}
                </p>

                <p className="font-semibold">
                  Harga:
                  {" "}
                  Rp {item.ticket_price.toLocaleString("id-ID")}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Sisa Kursi:
                  {" "}
                  {item.remaining_seats}
                </p>

                <button
                  onClick={() => handleCheckout(item)}
                  className="mt-4 w-full bg-barca-primary hover:bg-barca-secondary text-white py-3 rounded-xl font-bold transition"
                >
                  Pesan Tiket
                </button>
              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default MatchDetail;