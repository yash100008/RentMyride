
import React from "react";

function About() {
    return (
        <div className="min-h-screen bg-[#030a12] text-white pt-36 px-6 md:px-16 pb-20">

            <div className="max-w-5xl mx-auto">

                <p className="text-[#6b8cff] font-semibold tracking-widest mb-3">
                    ABOUT US
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                    Your Journey, Our Responsibility.
                </h1>

                <p className="text-gray-400 text-lg leading-8 max-w-3xl">
                    Welcome to Rent My Ride, a car rental platform designed
                    to make finding and booking a car simple and convenient.
                    We help customers explore different vehicles and choose
                    a car according to their travel needs and budget.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-14">

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h2 className="text-2xl font-semibold mb-4">
                            Our Mission
                        </h2>
                        <p className="text-gray-400 leading-7">
                            Our mission is to make car rentals easier through
                            a simple booking experience, transparent pricing
                            and a convenient vehicle selection process.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h2 className="text-2xl font-semibold mb-4">
                            Why Rent My Ride?
                        </h2>
                        <p className="text-gray-400 leading-7">
                            Explore different cars, check rental prices,
                            book your preferred vehicle and manage your
                            bookings from one platform.
                        </p>
                    </div>

                </div>

                <div className="mt-14 text-center">
                    <h2 className="text-3xl font-semibold mb-4">
                        Ready for Your Next Journey?
                    </h2>

                    <p className="text-gray-400 mb-7">
                        Find a car that suits your next trip.
                    </p>

                    <a
                        href="/cars"
                        className="inline-block bg-[#4169e1] hover:bg-[#3556c4] px-8 py-3 rounded-full transition"
                    >
                        Explore Cars
                    </a>
                </div>

            </div>
        </div>
    );
}

export default About;
