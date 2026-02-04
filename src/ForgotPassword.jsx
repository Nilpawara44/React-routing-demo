import React from 'react'
import { Link } from 'react-router-dom'

function ForgotPassword() {
  return (
    <div>
       <form className="space-y-5">

          {/* gmail */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* send button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Send Reset Link
          </button>
        </form>
        <p className="text-center text-gray-600 mt-6">
          Remembered your password?{" "}
        <Link to="/login" className="text-blue-600 font-semibold hover:underline"> Login</Link>
        </p>
    </div>
  )
}

export default ForgotPassword
