import React, { useEffect, useState } from "react";
import {
  getAllCars,
  getAllCustomers,
  getAllBookings,
} from "../../services/adminService";

function Dashboard() {
  const [cars, setCars] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [carData, customerData, bookingData] = await Promise.all([
        getAllCars(),
        getAllCustomers(),
        getAllBookings(),
      ]);

      setCars(carData);
      setCustomers(customerData);
      setBookings(bookingData);
    } catch (error) {
      console.error("Dashboard error:", error);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  // Dashboard calculations
  const availableCars = cars.filter((car) => car.status === "AVAILABLE").length;

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "PENDING",
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "CONFIRMED",
  ).length;

  const paidBookings = bookings.filter(
    (booking) =>
      booking.status === "CONFIRMED" && booking.paymentstatus === "PAID",
  );

  const totalRevenue = paidBookings.reduce(
    (total, booking) => total + Number(booking.totalAmount || 0),
    0,
  );

  const stats = [
    {
      title: "Total Cars",
      value: cars.length,
      icon: "🚗",
      color: "text-blue-400",
    },
    {
      title: "Available Cars",
      value: availableCars,
      icon: "🔑",
      color: "text-green-400",
    },
    {
      title: "Total Customers",
      value: customers.length,
      icon: "👥",
      color: "text-purple-400",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: "📅",
      color: "text-yellow-400",
    },
    {
      title: "Pending Bookings",
      value: pendingBookings,
      icon: "⏳",
      color: "text-orange-400",
    },
    {
      title: "Confirmed Bookings",
      value: confirmedBookings,
      icon: "✅",
      color: "text-teal-400",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080b14] text-white flex items-center justify-center">
        <p className="text-xl">Loading Dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#080b14] text-red-400 flex items-center justify-center">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Heading */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">Admin Dashboard</h1>

          <p className="text-gray-400 mt-2">
            Welcome to Rent My Ride administration.
          </p>
        </div>

        {/* Revenue Card */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-6 mb-8 shadow-lg">
          <p className="text-blue-100 text-sm">Total Paid Revenue</p>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </h2>

          <p className="text-blue-100 text-sm mt-2">
            Calculated from paid bookings only
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-400 text-sm">{item.title}</p>

                  <h2 className="text-3xl font-bold mt-3">{item.value}</h2>
                </div>

                <span className="text-3xl">{item.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Bookings */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>

          <div className="overflow-x-auto bg-[#111827] rounded-2xl border border-gray-800">
            <table className="w-full text-left">
              <thead className="bg-gray-800 text-gray-300">
                <tr>
                  <th className="p-4">Booking ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Car</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {[...bookings]
                  .reverse()
                  .slice(0, 5)
                  .map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-t border-gray-800 hover:bg-gray-800/50"
                    >
                      <td className="p-4">#{booking.id}</td>

                      <td className="p-4">{booking.customer?.name || "N/A"}</td>

                      <td className="p-4">
                        {booking.car?.brand} {booking.car?.model}
                      </td>

                      <td className="p-4">
                        ₹
                        {Number(booking.totalAmount || 0).toLocaleString(
                          "en-IN",
                        )}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            booking.status === "CONFIRMED"
                              ? "bg-green-500/20 text-green-400"
                              : booking.status === "CANCELLED"
                                ? "bg-red-500/20 text-red-400"
                                : booking.status === "COMPLETED"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                {bookings.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center p-6 text-gray-400">
                      No bookings available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="mt-8 text-right">
          <button
            onClick={fetchDashboardData}
            className="bg-[#4169e1] hover:bg-blue-700 px-6 py-3 rounded-full font-semibold transition"
          >
            Refresh Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
