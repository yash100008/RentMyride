import React from "react";

const cars = [
  {
    name: "Maruti Suzuki Swift",
    type: "Hatchback",
    price: 1200,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
    seats: 5,
    transmission: "Manual",
  },
  {
    name: "Hyundai Creta",
    type: "SUV",
    price: 2500,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
    seats: 5,
    transmission: "Automatic",
  },
  {
    name: "BMW 3 Series",
    type: "Luxury",
    price: 5000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
    seats: 5,
    transmission: "Automatic",
  },
];

const avatars = [
  "https://i.pravatar.cc/80?img=12",
  "https://i.pravatar.cc/80?img=33",
  "https://i.pravatar.cc/80?img=47",
];

const features = [
  {
    icon: "🚗",
    title: "Wide Car Collection",
    text: "Choose from a variety of cars for every journey.",
  },
  {
    icon: "💰",
    title: "Affordable Prices",
    text: "Enjoy transparent and budget-friendly rental prices.",
  },
  {
    icon: "🛡️",
    title: "Easy Booking",
    text: "Book your preferred car with a simple booking process.",
  },
];

function Home() {
  return (
    <div
      className="min-h-screen bg-[#030a12] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');`}</style>

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1800')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030a12] via-[#030a12]/85 to-[#030a12]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030a12] via-transparent to-[#030a12]/60" />
        <div className="absolute top-1/3 -left-32 w-[500px] h-[200px] bg-cyan-400/20 blur-[120px] rounded-full" />
        <div className="absolute -top-20 right-0 w-[350px] h-[450px] bg-pink-600/30 blur-[140px] rounded-full" />

        <div className="relative px-6 md:px-16 pt-36 md:pt-40 pb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 mb-8">
            <span className="text-[#4169e1]">♛</span> Trusted car rental
          </div>

          <h2 className="text-4xl md:text-6xl font-medium leading-tight mb-6">
            Find the car that feels just right for you
          </h2>

          <p className="text-gray-400 text-base md:text-lg max-w-xl mb-10">
            Discover a seamless way to choose the perfect vehicle based on your
            comfort, needs, and lifestyle.
          </p>

          <div className="inline-flex items-center gap-4 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="flex -space-x-3">
              {avatars.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="customer"
                  className="w-9 h-9 rounded-full border-2 border-[#030a12] object-cover"
                />
              ))}
            </div>
            <div>
              <p className="text-sm flex items-center gap-1">
                4.5{" "}
                <span className="text-yellow-400 tracking-tight">★★★★★</span>
              </p>
              <p className="text-[11px] text-gray-400">
                Rating reviews from 14.7M+ People
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CARS */}
      <section className="relative px-6 md:px-16 py-20 bg-gradient-to-b from-[#030a12] to-[#06121f]">
        <div className="absolute top-10 right-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="relative flex flex-col md:flex-row justify-between md:items-end mb-12 gap-4">
          <div>
            <p className="text-[#6b8cff] font-semibold tracking-widest text-sm mb-2">
              OUR COLLECTION
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold">Featured Cars</h2>
            <p className="text-gray-400 mt-2">
              Choose the perfect car for your next journey.
            </p>
          </div>

          <a
            href="/cars"
            className="text-[#6b8cff] hover:text-white font-medium transition"
          >
            View All Cars →
          </a>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.name}
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#4169e1]/60 hover:shadow-2xl hover:shadow-blue-900/40 transition duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="inline-block text-xs text-[#6b8cff] bg-[#4169e1]/15 px-3 py-1 rounded-full font-medium">
                  {car.type}
                </span>

                <h3 className="text-xl font-semibold mt-3">{car.name}</h3>

                <div className="flex justify-between text-gray-400 text-sm mt-4">
                  <span>👥 {car.seats} Seats</span>
                  <span>⚙️ {car.transmission}</span>
                </div>

                <div className="flex justify-between items-center border-t border-white/10 mt-5 pt-5">
                  <p className="font-bold text-xl">
                    ₹{car.price}
                    <span className="text-gray-400 text-sm font-normal">
                      {" "}
                      / day
                    </span>
                  </p>

                  <a
                    href="/cars"
                    className="bg-[#4169e1] hover:bg-[#3556c4] text-white text-sm px-5 py-2 rounded-full shadow-lg shadow-blue-600/30 transition"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative px-6 md:px-16 py-20 bg-[#06121f] overflow-hidden">
        <div className="absolute -bottom-20 left-0 w-80 h-80 bg-pink-600/10 blur-[130px] rounded-full" />

        <div className="relative text-center mb-12">
          <p className="text-[#6b8cff] font-semibold tracking-widest text-sm mb-2">
            WHY RENT WITH US
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            Why Choose Rent My Ride?
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-[#4169e1]/60 transition"
            >
              <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center text-3xl rounded-full bg-[#4169e1]/15 border border-[#4169e1]/30">
                {item.icon}
              </div>
              <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#02070d] border-t border-white/10 px-6 md:px-16 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h2 className="text-2xl font-semibold">
              Rent<span className="text-[#6b8cff]">MyRide.</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-sm">
              Your journey, your choice. Rent a car and explore the road with
              comfort.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <div className="flex flex-col gap-2 text-gray-400">
              <a href="/" className="hover:text-white transition">Home</a>
              <a href="/cars" className="hover:text-white transition">Our Cars</a>
              <a href="/about" className="hover:text-white transition">About Us</a>
              <a href="/contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Contact</h3>
            <p className="text-gray-400">Email: support@rentmyride.com</p>
            <p className="text-gray-400 mt-2">Phone: +91 9876543210</p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-sm">
          © 2026 Rent My Ride. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;