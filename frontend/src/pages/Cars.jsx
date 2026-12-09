import React, { useEffect, useState } from "react";
import { getAvailableCars } from "../services/carService";
import { Link } from "react-router-dom";

function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getAvailableCars();
      setCars(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load cars. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b14] text-white px-6 md:px-16 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">
          Explore Our <span className="text-[#4169e1]">Cars</span>
        </h1>

        <p className="text-gray-400 mt-4">
          Choose your perfect ride for your next journey.
        </p>
      </div>

      {loading && <p className="text-center text-gray-400">Loading cars...</p>}

      {error && <p className="text-center text-red-400">{error}</p>}

      {!loading && !error && cars.length === 0 && (
        <p className="text-center text-gray-400">No available cars found.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#4169e1] transition"
          >
            <img
              src={
                car.imageUrl ||
                "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
              }
              alt={`${car.brand} ${car.model}`}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-semibold">
                {car.brand} {car.model}
              </h2>

              <p className="text-gray-400 mt-2">{car.type}</p>

              <div className="flex justify-between items-center mt-6">
                <div>
                  <p className="text-2xl font-bold text-[#4169e1]">
                    ₹{car.pricePerDay}
                  </p>

                  <p className="text-gray-500 text-sm">Per day</p>
                </div>

                <Link
                  to={`/book/${car.id}`}
                  className="bg-[#4169e1] hover:bg-blue-700 px-5 py-3 rounded-full text-sm transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cars;
