import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { getCarById } from "../services/carService";

function Booking() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const data = await getCarById(id);
        setCar(data);
      } catch (error) {
        setError("Unable to load car details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  // Calculate rental days
  const totalDays =
    pickupDate && returnDate
      ? Math.max(
          0,
          Math.ceil(
            (Date.parse(`${returnDate}T00:00:00`) -
              Date.parse(`${pickupDate}T00:00:00`)) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0;

  // Calculate total amount
  const totalAmount = car ? totalDays * Number(car.pricePerDay) : 0;

  const today = new Date().toLocaleDateString("en-CA");

  const handleCustomerChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!car || car.status !== "AVAILABLE") {
      setMessage("This car is not available.");
      return;
    }

    if (!pickupDate || !returnDate || totalDays <= 0) {
      setMessage("Please select valid pickup and return dates.");
      return;
    }

    try {
      // Step 1: Save customer details
      const customerResponse = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/customers/find-or-create`,
        customer,
      );

      const customerId = customerResponse.data.id;

      // Step 2: Create booking
      const bookingResponse = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/bookings`,
        {
          customerId: customerId,
          carId: car.id,
          pickupDate: pickupDate,
          returnDate: returnDate,
        },
      );

      navigate("/booking-success", {
        state: {
          booking: bookingResponse.data,
        },
      });
    } catch (error) {
      console.error(error);

      const errorMessage =
        error.response?.data?.message || "Booking failed. Please try again.";

      setMessage(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080b14] text-white flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="min-h-screen bg-[#080b14] text-red-400 flex justify-center items-center">
        {error || "Car not found"}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white px-6 md:px-16 py-12">
      <h1 className="text-4xl font-bold text-center mb-10">
        Book Your <span className="text-[#4169e1]">Ride</span>
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Car Details */}

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <img
            src={
              car.imageUrl ||
              "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
            }
            alt={`${car.brand} ${car.model}`}
            className="w-full h-64 object-cover"
          />

          <div className="p-6">
            <h2 className="text-2xl font-bold">
              {car.brand} {car.model}
            </h2>

            <p className="text-gray-400 mt-2">{car.type}</p>

            <p className="text-3xl font-bold text-[#4169e1] mt-5">
              ₹{car.pricePerDay}
              <span className="text-sm text-gray-400"> / day</span>
            </p>

            <p className="text-gray-400 mt-4">
              Registration: {car.registrationNo}
            </p>

            <p className="text-green-400 mt-2">Status: {car.status}</p>
          </div>
        </div>

        {/* Booking Form */}

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Booking Details</h2>

          <form onSubmit={handleBooking} className="space-y-5">
            <div>
              <label className="block text-gray-300 mb-2">Full Name</label>

              <input
                type="text"
                name="name"
                value={customer.name}
                onChange={handleCustomerChange}
                placeholder="Enter your name"
                required
                className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 outline-none focus:border-[#4169e1]"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Email Address</label>

              <input
                type="email"
                name="email"
                value={customer.email}
                onChange={handleCustomerChange}
                placeholder="Enter your email"
                required
                className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 outline-none focus:border-[#4169e1]"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Phone Number</label>

              <input
                type="tel"
                name="phone"
                value={customer.phone}
                onChange={handleCustomerChange}
                placeholder="Enter your phone number"
                required
                pattern="[0-9]{10}"
                maxLength="10"
                className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 outline-none focus:border-[#4169e1]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Pickup Date</label>

                <input
                  type="date"
                  min={today}
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    setReturnDate("");
                  }}
                  required
                  className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Return Date</label>

                <input
                  type="date"
                  min={pickupDate || today}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                  disabled={!pickupDate}
                  className="w-full bg-[#080b14] border border-white/10 rounded-lg p-3 text-white disabled:opacity-50"
                />
              </div>
            </div>

            {/* Price Calculation */}

            <div className="bg-[#080b14] rounded-xl p-5 space-y-3">
              <div className="flex justify-between text-gray-400">
                <span>Price per day</span>
                <span>₹{car.pricePerDay}</span>
              </div>

              <div className="flex justify-between text-gray-400">
                <span>Total Days</span>
                <span>{totalDays}</span>
              </div>

              <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                <span className="font-semibold">Total Amount</span>

                <span className="text-2xl font-bold text-[#4169e1]">
                  ₹{totalAmount}
                </span>
              </div>
            </div>

            {message && (
              <p className="text-sm text-center text-yellow-400">{message}</p>
            )}

            <button
              type="submit"
              disabled={totalDays <= 0 || car.status !== "AVAILABLE"}
              className="w-full bg-[#4169e1] hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-full font-semibold transition"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Booking;
