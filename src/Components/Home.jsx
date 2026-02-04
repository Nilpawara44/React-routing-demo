import React from "react";
import localbuddy from '../assets/localbuddy.png'

function Home() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Discover Trusted <span className="text-blue-600">Local Guides</span>
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Find experienced local guides, explore places like a local,
            and book guides easily for your travel dates.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Explore Places
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
              Become a Guide
            </button>
          </div>
        </div>

        {/* Right Visual Placeholder */}
        <div className="hidden md:flex justify-center">
          <div className="w-80 h-80 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-semibold">
            <img src={localbuddy} alt="LocalBuddyImage" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
