import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaChevronRight } from "react-icons/fa";

const MatchCard = ({ match }) => {
  if (!match) return null;

  const formatTanggal = (dateString) => {
    const options = { weekday: "short", day: "numeric", month: "short", year: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  return (
    <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 hover:border-barca-accent/30 transition-all duration-300 transform hover:-translate-y-1 group">
      
      {}
      <div className="relative h-44 w-full overflow-hidden bg-gray-950">
        <img 
          src={match.banner} 
          alt={`FC Barcelona VS ${match.opponent ? match.opponent.name : "Lawan"}`} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {}
        <span className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-md">
          {match.stadium_name || "Spotify Camp Nou"}
        </span>
      </div>

      {}
      <div className="flex flex-col flex-grow p-5">
        {}
        <div className="flex items-center gap-3 mb-4">
          {}
          {match.opponent && match.opponent.logo ? (
            <img 
              src={match.opponent.logo} 
              alt={match.opponent.name} 
              className="w-10 h-10 object-contain"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500 text-sm border">
              {match.opponent ? match.opponent.name.charAt(0) : "V"}
            </div>
          )}
          {}
          <div className="flex flex-col">
            <span className="text-xs font-bold text-barca-secondary uppercase tracking-wider">FC Barcelona</span>
            <span className="text-base font-black text-gray-800 tracking-tight leading-tight">
              {match.opponent ? match.opponent.name : "Opponent"}
            </span>
          </div>
        </div>

        {}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 font-medium">
          <FaCalendarAlt className="text-barca-primary" />
          <span>{formatTanggal(match.match_date)} &bull; {match.match_time.substring(0, 5)} WIB</span>
        </div>

        {}
        <Link 
          to={`/matches/${match.id}`} 
          className="mt-auto flex items-center justify-center gap-2 bg-barca-primary hover:bg-barca-secondary text-white text-xs font-bold py-3 px-4 rounded-xl transition-colors duration-300 w-full shadow-md"
        >
          <span>Detail Pertandingan</span>
          <FaChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  );
};

export default MatchCard;
