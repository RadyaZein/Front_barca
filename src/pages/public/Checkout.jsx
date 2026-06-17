import React, { useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import Swal from "sweetalert2";

import { createOrder } from "../../services/order.service";

const Checkout = () => {
  const navigate = useNavigate();

  const { state } = useLocation();

  const selectedStand = state?.stand;
  const match = state?.match;

  const [quantity, setQuantity] = useState(1);

  const [paymentMethod, setPaymentMethod] = useState("ewallet");

  const [loading, setLoading] = useState(false);

  if (!selectedStand || !match) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>Data checkout tidak ditemukan.</p>
      </div>
    );
  }

  const totalPrice =
    selectedStand.ticket_price * quantity;

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        match_id: match.id,
        match_stand_id: selectedStand.id,
        quantity,
        payment_method: paymentMethod,
      };

      const response = await createOrder(payload);

      await Swal.fire({
        icon: "success",
        title: "Pesanan Berhasil",
        text: response.data.message,
      });

      navigate("/");
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text:
          error?.response?.data?.message ||
          "Terjadi kesalahan.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto px-4">

        <h1 className="text-4xl font-black text-barca-primary mb-8">
          Checkout Ticket
        </h1>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="font-bold text-xl mb-4">
            {selectedStand.stand.name}
          </h2>

          <p className="mb-2">
            Kategori:
            {" "}
            {selectedStand.stand.category}
          </p>

          <p className="mb-6">
            Harga:
            {" "}
            Rp{" "}
            {selectedStand.ticket_price.toLocaleString(
              "id-ID"
            )}
          </p>

          {}
          <div className="mb-5">
            <label className="block mb-2 font-semibold">
              Jumlah Tiket
            </label>

            <input
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
              className="w-full border rounded-xl p-3"
            />
          </div>

          {}
          <div className="mb-5">
            <label className="block mb-2 font-semibold">
              Metode Pembayaran
            </label>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              className="w-full border rounded-xl p-3"
            >
              <option value="ewallet">
                E-Wallet
              </option>

              <option value="transfer">
                Transfer Bank
              </option>

              <option value="credit_card">
                Credit Card
              </option>
            </select>
          </div>

          {}
          <div className="mb-6">
            <p className="font-bold text-lg">
              Total:
              {" "}
              Rp{" "}
              {totalPrice.toLocaleString("id-ID")}
            </p>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-barca-primary hover:bg-barca-secondary text-white py-4 rounded-xl font-bold"
          >
            {loading
              ? "Memproses..."
              : "Bayar Sekarang"}
          </button>

        </div>
      </div>
    </section>
  );
};

export default Checkout;