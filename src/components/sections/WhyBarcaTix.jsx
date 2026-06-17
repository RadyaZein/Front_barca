import React from "react";
import { FaFutbol, FaTicketAlt, FaQrcode, FaShieldAlt } from "react-icons/fa";

const WhyBarcaTix = () => {
  const features = [
    {
      icon: <FaFutbol className="w-8 h-8 text-barca-accent" />,
      title: "Easy Booking",
      description: "Pesan tiket pertandingan FC Barcelona pilihanmu hanya dalam beberapa klik mudah, kapan saja dan di mana saja."
    },
    {
      icon: <FaTicketAlt className="w-8 h-8 text-barca-accent" />,
      title: "Digital Ticket",
      description: "Tidak perlu cetak tiket fisik. Tiket digital tersimpan aman di akunmu dan dikirim langsung ke email."
    },
    {
      icon: <FaQrcode className="w-8 h-8 text-barca-accent" />,
      title: "QR Code Ticket",
      description: "Masuk ke stadion secara cepat dan mudah dengan melakukan scan kode QR langsung dari smartphone-mu."
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 text-barca-accent" />,
      title: "Official Match Experience",
      description: "Jaminan tiket resmi 100% untuk menikmati atmosfir langsung dan magis di stadion Spotify Camp Nou."
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl md:text-4xl font-black text-gray-800 tracking-tight mb-4">
            Mengapa Memilih <span className="text-barca-primary">Barca</span><span className="text-barca-accent">TiX</span>?
          </h2>
          <div className="w-16 h-1 bg-barca-primary mx-auto rounded-full mb-4" />
          <p className="text-sm md:text-base text-gray-500 font-medium">
            Platform terbaik, tercepat, dan paling aman untuk mengamankan tempat dudukmu di setiap laga krusial FC Barcelona.
          </p>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-gray-100 hover:border-barca-accent/30 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-barca-primary to-barca-secondary flex items-center justify-center mb-6 shadow-md shadow-barca-primary/10">
                {feature.icon}
              </div>
              
              {}
              <h3 className="text-lg font-black text-gray-800 mb-3 tracking-tight">
                {feature.title}
              </h3>
              
              {}
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyBarcaTix;
