// src/Layout/PrivateLayout.jsx
import React from "react";
import { useAuth } from "../Context/AuthContext";
import Navbar from "../Pages/Home/Navbar";
import Sidebar from "../Components/Sidebar"; // optional
import AdminDashboard from "../Pages/Admin/AdminDashboard"; // if you have this
import RegularDashboard from "../Pages/Home/MainDashboard"; // for regular users

const PrivateLayout = ({ children }) => {
  const { user } = useAuth();

  if (!user) return null; // loading guard

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="flex flex-1">
        {/* Optional: Show Sidebar for admin only */}
        {user.role === "admin" && <Sidebar />}

        <main className="flex-1 p-4">
          {/* Role-based content rendering */}
          {user.role === "admin" ? (
            <AdminDashboard />
          ) : (
            <RegularDashboard />
          )}
        </main>
      </div>
    </div>
  );
};

export default PrivateLayout;
