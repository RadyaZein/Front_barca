import React, { useState, useEffect } from "react";
import HeroBanner from "../../components/banners/HeroBanner";
import CountdownComp from "../../components/countdown/CountdownComp";
import MatchCard from "../../components/cards/MatchCard";
import WhyBarcaTix from "../../components/sections/WhyBarcaTix";
import { getCountdown, getUpcomingMatches } from "../../services/home.service";

const Home = () => {
  const [countdownMatch, setCountdownMatch] = useState(null);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [countdownData, upcomingData] = await Promise.all([
          getCountdown(),
          getUpcomingMatches(),
        ]);

        setCountdownMatch(countdownData);
        setUpcomingMatches(upcomingData.slice(0, 6));
      } catch (err) {
        setError("Failed to load match data.");
        console.error("Kesalahan saat mengambil data halaman Home:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        {}
        <div className="w-12 h-12 border-4 border-barca-primary/30 border-t-barca-primary rounded-full animate-spin"></div>
        <p className="text-sm font-bold text-gray-500 tracking-wider">Memuat data BarcaTiX...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-2xl font-bold mb-2">
          !
        </div>
        <h3 className="text-xl font-bold text-gray-800">Terjadi Gangguan</h3>
        <p className="text-sm text-gray-500 max-w-sm">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-2 bg-barca-primary hover:bg-barca-secondary text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-colors duration-300 shadow-md"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {}
      <HeroBanner match={countdownMatch} />

      {}
      {countdownMatch && (
        <div className="relative -mt-16 z-25">
          <CountdownComp 
            matchDate={countdownMatch.match_date} 
            matchTime={countdownMatch.match_time} 
          />
        </div>
      )}

      {}
      <section id="upcoming-matches" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        {}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-black text-gray-800 tracking-tight mb-3">
            Pertandingan Mendatang
          </h2>
          <div className="w-12 h-1 bg-barca-primary rounded-full mb-3" />
          <p className="text-xs md:text-sm text-gray-500 font-semibold uppercase tracking-wider">
            Upcoming Matches
          </p>
        </div>

        {}
        {upcomingMatches.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">No upcoming matches available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </section>

      {}
      <WhyBarcaTix />
    </div>
  );
};

export default Home;
