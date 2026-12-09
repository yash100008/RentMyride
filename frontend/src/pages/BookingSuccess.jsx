import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { downloadInvoice } from "../services/bookingService";

function BookingSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking;

  const handleDownloadInvoice = async () => {
    try {
      const blob = await downloadInvoice(booking.id);

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `invoice-${booking.id}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Unable to download invoice. Please try again.");
    }
  };

  if (!booking) {
    return (
      <div className="min-h-screen bg-[#080b14] text-white flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Booking details not found</h2>

        <button
          onClick={() => navigate("/cars")}
          className="mt-5 bg-[#4169e1] px-6 py-3 rounded-full"
        >
          Explore Cars
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Success Header */}

        <div className="text-center mb-10">
          <div className="text-green-400 text-6xl mb-4">✓</div>

          <h1 className="text-4xl font-bold">Booking Successful!</h1>

          <p className="text-gray-400 mt-3">
            Your booking request has been submitted successfully.
          </p>
        </div>

        {/* Booking Details */}

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Booking Details</h2>

      <span className={`px-4 py-2 rounded-full text-sm ${
    booking.status === "CONFIRMED"
        ? "bg-green-500/20 text-green-400"
        : booking.status === "CANCELLED"
        ? "bg-red-500/20 text-red-400"
        : "bg-yellow-500/20 text-yellow-400"
}`}>
    {booking.status}
</span>
          </div>

          <div className="space-y-5">
            <div className="flex justify-between">
              <span className="text-gray-400">Booking ID</span>
              <span className="font-semibold">#{booking.id}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Customer</span>
              <span className="font-semibold">
                {booking.customer?.name || "Customer"}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Car</span>
              <span className="font-semibold text-right">
                {booking.car?.brand} {booking.car?.model}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Pickup Date</span>
              <span>{booking.pickupDate}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Return Date</span>
              <span>{booking.returnDate}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Total Days</span>
              <span>{booking.totalDays}</span>
            </div>

            <div className="border-t border-white/10 pt-5 flex justify-between items-center">
              <span className="font-semibold">Total Amount</span>

              <span className="text-3xl font-bold text-[#4169e1]">
                ₹{booking.totalAmount}
              </span>
            </div>

            {booking.invoiceNumber && (
              <div className="flex justify-between">
                <span className="text-gray-400">Invoice Number</span>
                <span>{booking.invoiceNumber}</span>
              </div>
            )}
          </div>

          {/* Invoice Button */}

          {/* Invoice Button */}

          {booking.invoiceNumber ? (
            <>
              <p className="text-center text-green-400 mt-6 text-sm">
                Your bill has been generated successfully!
              </p>

              <button
                onClick={handleDownloadInvoice}
                className="w-full mt-4 bg-[#4169e1] hover:bg-blue-700 py-3 rounded-full font-semibold transition"
              >
                Download Bill PDF
              </button>
            </>
          ) : (
            <p className="text-center text-yellow-400 mt-8 text-sm">
              Your bill is being generated. Please try again.
            </p>
          )}

          <button
            onClick={() => navigate("/cars")}
            className="w-full mt-4 border border-white/20 hover:bg-white/10 py-3 rounded-full transition"
          >
            Explore More Cars
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingSuccess;
