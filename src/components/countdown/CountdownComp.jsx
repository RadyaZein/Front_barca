import React, { useState, useEffect } from "react";

const CountdownComp = ({ matchDate, matchTime }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    if (!matchDate || !matchTime) return;

    const targetDateTime = new Date(`${matchDate}T${matchTime}`);

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDateTime - now;

      let newTimeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true
      };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          isExpired: false
        };
      }

      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();

    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [matchDate, matchTime]);

  if (timeLeft.isExpired) {
    return (
      <div className="flex justify-center my-6">
        <div className="bg-barca-secondary text-white px-6 py-3 rounded-xl font-bold shadow-md">
          Pertandingan Sedang Berlangsung / Telah Selesai
        </div>
      </div>
    );
  }

  const formatNumber = (num) => {
    return num < 10 ? `0${num}` : num;
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h3 className="text-xs md:text-sm font-bold tracking-widest uppercase text-gray-500">
          Kick-off Mulai Dalam
        </h3>
      </div>

      {}
      <div className="grid grid-cols-4 gap-3 sm:gap-6">
        {}
        <div className="flex flex-col items-center p-3 sm:p-5 bg-white rounded-2xl border-b-4 border-barca-primary shadow-lg transition-transform duration-300 hover:scale-105">
          <span className="text-2xl sm:text-5xl font-black text-barca-primary font-mono tracking-tight">
            {formatNumber(timeLeft.days)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase mt-2">
            Hari
          </span>
        </div>

        {}
        <div className="flex flex-col items-center p-3 sm:p-5 bg-white rounded-2xl border-b-4 border-barca-primary shadow-lg transition-transform duration-300 hover:scale-105">
          <span className="text-2xl sm:text-5xl font-black text-barca-primary font-mono tracking-tight">
            {formatNumber(timeLeft.hours)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase mt-2">
            Jam
          </span>
        </div>

        {}
        <div className="flex flex-col items-center p-3 sm:p-5 bg-white rounded-2xl border-b-4 border-barca-primary shadow-lg transition-transform duration-300 hover:scale-105">
          <span className="text-2xl sm:text-5xl font-black text-barca-primary font-mono tracking-tight">
            {formatNumber(timeLeft.minutes)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase mt-2">
            Menit
          </span>
        </div>

        {}
        <div className="flex flex-col items-center p-3 sm:p-5 bg-white rounded-2xl border-b-4 border-barca-accent shadow-lg transition-transform duration-300 hover:scale-105 animate-pulse">
          <span className="text-2xl sm:text-5xl font-black text-barca-accent font-mono tracking-tight">
            {formatNumber(timeLeft.seconds)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase mt-2">
            Detik
          </span>
        </div>
      </div>
    </div>
  );
};

export default CountdownComp;
