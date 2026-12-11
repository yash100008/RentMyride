import React, { useEffect, useState } from "react";
import {
  getAllBookings,
  updateBookingStatus,
  updatePaymentStatus,
} from "../../services/adminService";
import AdminNavbar from "../../components/AdminNavbar";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Confirm or cancel booking
  const handleStatusChange = async (id, status) => {
    try {
      await updateBookingStatus(id, status);

      // Fetch the latest booking data
      await fetchBookings();

      alert(`Booking ${status.toLowerCase()} successfully!`);
    } catch (error) {
      console.error(error);
      alert("Unable to update booking status.");
    }
  };

  // Update payment
  const handlePayment = async (id) => {
    const paymentMethod = window.prompt(
      "Enter payment method (UPI, CASH, CARD):",
    );

    if (!paymentMethod) return;

    try {
      await updatePaymentStatus(id, "PAID", paymentMethod);
      alert("Payment updated successfully!");
      fetchBookings();
    } catch (error) {
      console.error(error);
      alert("Unable to update payment.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080b14] text-white flex items-center justify-center">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white p-6 md:p-10">
      <AdminNavbar />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Manage <span className="text-[#4169e1]">Bookings</span>
        </h1>

        <p className="text-gray-400 mb-8">
          View and manage all customer bookings.
        </p>

        {error && <p className="text-red-400 mb-5">{error}</p>}

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-white/5 text-gray-400">
              <tr>
                <th className="p-4">Booking ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Car</th>
                <th className="p-4">Pickup</th>
                <th className="p-4">Return</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-white/10 hover:bg-white/5"
                >
                  <td className="p-4">#{booking.id}</td>

                  <td className="p-4">
                    <p>{booking.customer?.name}</p>
                    <p className="text-gray-500 text-sm">
                      {booking.customer?.email}
                    </p>
                  </td>

                  <td className="p-4">
                    {booking.car?.brand} {booking.car?.model}
                  </td>

                  <td className="p-4">{booking.pickupDate}</td>

                  <td className="p-4">{booking.returnDate}</td>

                  <td className="p-4 text-[#4169e1] font-semibold">
                    ₹{booking.totalAmount}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        booking.status === "CONFIRMED"
                          ? "bg-green-500/20 text-green-400"
                          : booking.status === "CANCELLED"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="p-4">{booking.paymentstatus}</td>

                  <td className="p-4">
                    <div className="flex flex-col gap-2">
                      {booking.status === "PENDING" && (
                        <>
                          <button
                            onClick={() =>
                              handleStatusChange(booking.id, "CONFIRMED")
                            }
                            className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded-lg text-sm"
                          >
                            Confirm
                          </button>

                          <button
                            onClick={() =>
                              handleStatusChange(booking.id, "CANCELLED")
                            }
                            className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm"
                          >
                            Cancel
                          </button>
                        </>
                      )}

                      {/* {booking.status === "CONFIRMED" &&
                                                booking.paymentStatus !== "PAID" && (
                                                    <button
                                                        onClick={() =>
                                                            handlePayment(booking.id)
                                                        }
                                                        className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm"
                                                    >
                                                        Mark Paid
                                                    </button>
                                                )} */}

                      {booking.invoiceNumber && (
                        <span className="text-xs text-gray-400">
                          {booking.invoiceNumber}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {bookings.length === 0 && (
            <p className="text-center text-gray-400 py-10">
              No bookings found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageBookings;
