// src/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-4">
    <h1 className="text-5xl font-bold mb-4">404</h1>
    <p className="text-lg mb-6">Page Not Found</p>
    <Link to="/" className="text-blue-600 underline">
      Go to Dashboard
    </Link>
  </div>
);

export default NotFound;
