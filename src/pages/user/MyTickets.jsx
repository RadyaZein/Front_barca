import React, { useEffect, useState } from "react";

import { getTickets } from "../../services/ticket.service";

import jsPDF from "jspdf";

const MyTickets = () => {
  const [tickets, setTickets] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchTickets = async () => {
    try {
      setLoading(true);

      const data = await getTickets();

      setTickets(data);
    } catch (err) {
      console.error(err);

      setError("Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  };

const downloadTicket = (ticket) => {
  const pdf = new jsPDF();

  pdf.setFontSize(18);
  pdf.text("BarcaTiX Ticket", 20, 20);

  pdf.setFontSize(12);
  pdf.text(`Ticket Code : ${ticket.ticket_code}`, 20, 40);

  pdf.text(
    `Seat Number : ${ticket.seat_number}`,
    20,
    50
  );

  pdf.text(
    `Price : Rp ${ticket.price.toLocaleString(
      "id-ID"
    )}`,
    20,
    60
  );

  pdf.addImage(
    ticket.qr_code,
    "PNG",
    20,
    80,
    60,
    60
  );

  pdf.save(
    `${ticket.ticket_code}.pdf`
  );
};

  useEffect(() => {
    fetchTickets();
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
    <section className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-4xl font-black text-barca-primary mb-8">
          My Tickets
        </h1>

        {tickets.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">
              Belum ada tiket.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-white rounded-2xl shadow-md p-5"
              >
                <h2 className="font-bold text-lg mb-3">
                  {ticket.ticket_code}
                </h2>

                <p className="mb-2">
                  Seat:
                  {" "}
                  {ticket.seat_number}
                </p>

                <p className="mb-4">
                  Harga:
                  {" "}
                  Rp{" "}
                  {ticket.price.toLocaleString("id-ID")}
                </p>

                {}
                <img
                  src={ticket.qr_code}
                  alt={ticket.ticket_code}
                  className="w-40 h-40 mx-auto"
                />
                <button
  onClick={() => downloadTicket(ticket)}
  className="w-full mt-4 bg-barca-primary text-white py-2 rounded-xl font-bold hover:bg-barca-secondary transition"
>
  Download PDF
</button>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default MyTickets;