import React from "react";

function Contact() {
  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">
            Contact <span className="text-blue-600">Me</span>
          </h1>
          <p className="mt-4 text-gray-600">
            Feel free to reach out for collaboration, queries, or feedback.
          </p>
        </div>

     
        <div className="bg-white shadow-md rounded-2xl p-8 max-w-3xl mx-auto">
          <div className="space-y-5 text-gray-700 text-lg">

            <p>
              <span className="font-semibold">Name:</span> Nilesh Pawara
            </p>

            <p>
              <span className="font-semibold">Email:</span>{" "}
              <span className="text-gray-500">
                nilpawara1@gmail.com
              </span>
            </p>

            <p>
              <span className="font-semibold">Mobile:</span>{" "}
              <span className="text-gray-500">
                +91 8999093368
              </span>
            </p>

            <p className="pt-4 text-gray-600">
              I’m open to project discussions, learning opportunities,
              and constructive feedback.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
