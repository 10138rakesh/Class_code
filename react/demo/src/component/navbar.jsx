import React from "react";

function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 shadow">
      <div className="font-bold text-lg text-blue-700">Domino's Pizza</div>

      <div className="flex space-x-6 text-gray-700 font-medium">
        <div>Our Menu</div>
        <div>Our Store</div>
        <div>Gift Card</div>
        <div>Contact</div>
        <button className="bg-red-600 text-white px-4 py-1 rounded">
          Download App
        </button>
      </div>
    </div>
  );
}

export default Navbar;
