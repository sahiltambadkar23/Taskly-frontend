import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex flex-col md:flex-row justify-between items-center md:items-center shadow-md">
      <Link
        to="/dashboard"
        className="font-bold text-xl md:text-2xl hover:text-yellow-300 transition"
      >
        Taskly
      </Link>

      <div className="flex flex-col md:flex-row gap-3 md:gap-6 mt-3 md:mt-0 items-center">
        <Link
          to="/dashboard"
          className="hover:text-yellow-300 transition font-medium"
        >
          Dashboard
        </Link>
        <Link
          to="/profile"
          className="hover:text-yellow-300 transition font-medium"
        >
          Profile
        </Link>

        {user ? (
          <button
            onClick={logout}
            className="bg-white text-indigo-600 px-4 py-1 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/hero"
            className="bg-white text-indigo-600 px-4 py-1 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
