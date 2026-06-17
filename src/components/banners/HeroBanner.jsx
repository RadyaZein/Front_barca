import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaMapMarkerAlt, FaTicketAlt } from "react-icons/fa";
import barcaLogo from "../../assets/images/barcelona-logo.png";

const HeroBanner = ({ match }) => {
  if (!match) {
    return (
      <div className="relative w-full h-[70vh] bg-gradient-to-r from-barca-primary to-barca-secondary flex items-center justify-center text-white">
        <p className="text-xl font-medium tracking-wider animate-pulse">Memuat pertandingan terdekat...</p>
      </div>
    );
  }

  const formatTanggal = (dateString) => {
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  return (
    <section className="relative w-full min-h-[75vh] flex items-center justify-center overflow-hidden bg-gray-950">
      {}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] hover:scale-105"
        style={{ backgroundImage: `url(${match.banner})` }}
      />
      {}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-transparent to-transparent" />

      {}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center text-center text-white">
        {}
        <span className="bg-barca-accent text-barca-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-pulse shadow-lg">
          Pertandingan Terdekat
        </span>

        {}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 mb-8 w-full max-w-4xl">
          {}
          <div className="flex flex-col items-center gap-3 md:w-1/3">
            <img 
              src={barcaLogo} 
              alt="FC Barcelona" 
              className="w-16 h-16 md:w-24 md:h-24 object-contain filter drop-shadow-lg"
            />
            <h3 className="text-lg md:text-xl font-bold tracking-wide mt-2">FC Barcelona</h3>
          </div>

          {}
          <div className="flex flex-col items-center justify-center">
            <span className="text-barca-accent font-black text-3xl md:text-5xl italic tracking-tighter filter drop-shadow-md">
              VS
            </span>
          </div>

          {}
          <div className="flex flex-col items-center gap-3 md:w-1/3">
            {match.opponent && match.opponent.logo ? (
              <img 
                src={match.opponent.logo} 
                alt={match.opponent.name} 
                className="w-16 h-16 md:w-24 md:h-24 object-contain filter drop-shadow-lg"
              />
            ) : (
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 flex items-center justify-center text-3xl font-bold border border-white/20">
                {match.opponent ? match.opponent.name.charAt(0) : "V"}
              </div>
            )}
            <h3 className="text-lg md:text-xl font-bold tracking-wide mt-2">
              {match.opponent ? match.opponent.name : "Lawan"}
            </h3>
          </div>
        </div>

        {}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 text-sm md:text-base text-gray-300 mb-10 bg-black/40 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
          {}
          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-barca-accent text-lg" />
            <span>{formatTanggal(match.match_date)} | {match.match_time.substring(0, 5)} WIB</span>
          </div>
          {}
          <div className="hidden sm:block w-px h-5 bg-white/20" />
          {}
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-barca-accent text-lg" />
            <span>{match.stadium_name || "Spotify Camp Nou"}</span>
          </div>
        </div>

        {}
        <Link 
          to={`/matches/${match.id}`} 
          className="inline-flex items-center gap-3 bg-barca-accent text-barca-primary px-8 py-4 rounded-xl font-bold text-base md:text-lg hover:bg-amber-400 transition-all duration-300 shadow-xl hover:shadow-barca-accent/30 transform hover:-translate-y-0.5 group"
        >
          <FaTicketAlt className="group-hover:rotate-12 transition-transform duration-300" />
          Pesan Tiket Sekarang
        </Link>
      </div>
    </section>
  );
};

export default HeroBanner;
