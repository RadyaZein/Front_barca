import React, { useEffect, useMemo, useState } from "react";

import { getMatches } from "../../services/match.service";

import MatchCard from "../../components/cards/MatchCard";

const Matches = () => {
  const [matches, setMatches] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const fetchMatches = async () => {
    try {
      setLoading(true);

      const data = await getMatches();

      const sortedMatches = [...data].sort((a, b) => {
        const dateA = new Date(
          `${a.match_date}T${a.match_time}`
        );

        const dateB = new Date(
          `${b.match_date}T${b.match_time}`
        );

        return dateA - dateB;
      });

      setMatches(sortedMatches);
    } catch (err) {
      console.error(err);

      setError("Failed to load match data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const filteredMatches = useMemo(() => {
    return matches.filter((match) =>
      match.opponent?.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [matches, search]);

  const totalPages = Math.ceil(
    filteredMatches.length / itemsPerPage
  );

  const currentMatches = filteredMatches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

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
    <section className="min-h-screen bg-gray-50 py-10">
      {}
      <div className="max-w-7xl mx-auto px-4">

        {}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-barca-primary mb-2">
            Upcoming Matches
          </h1>

          <p className="text-gray-500">
            Temukan pertandingan FC Barcelona dan pesan tiketmu.
          </p>
        </div>

        {}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Cari lawan pertandingan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-barca-primary"
          />
        </div>

        {}
        {currentMatches.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No upcoming matches available.
            </p>
          </div>
        ) : (
          <>
            {}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentMatches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                />
              ))}
            </div>

            {}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setCurrentPage(index + 1)
                    }
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      currentPage === index + 1
                        ? "bg-barca-primary text-white"
                        : "bg-white border"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Matches;