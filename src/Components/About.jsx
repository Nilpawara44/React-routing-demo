import React from "react";

function About() {
  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* title */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-gray-900">
            About <span className="text-blue-600">LocalBuddy</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            A platform built to connect travelers with trusted local guides
            for authentic, location-based experiences.
          </p>
        </div>

        {/* main div */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* about Localbuddy */}
          <div className="space-y-5 text-gray-700 text-lg">
            <p>
              LocalBuddy is designed to make travel more meaningful by
              helping users discover places through the knowledge of local
              experts.
            </p>

            <p>
              Travelers can search for locations, view verified local guide
              profiles, and book guides for specific dates — all in one
              place.
            </p>

            <p>
              For local guides, LocalBuddy provides a platform to showcase
              their expertise and earn by sharing real, on-ground knowledge.
            </p>
          </div>

          {/* my info */}
          <div className="bg-white shadow-md rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              About the Creator
            </h2>

            <p className="text-gray-700 mb-3">
              <span className="font-semibold">Name:</span> Nilesh Pawara
            </p>

            <p className="text-gray-700 mb-3">
              <span className="font-semibold">Education:</span> MCA Student  
              <br />
              <span className="text-sm text-gray-500">
                (BCA Graduate – 2023)
              </span>
            </p>

            <p className="text-gray-700 mb-3">
              <span className="font-semibold">Background:</span> Computer
              Science, Web Development, MERN Stack
            </p>

            <p className="text-gray-700">
              LocalBuddy is built as a practical project with a focus on
              solving real-world travel problems using modern web
              technologies.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
