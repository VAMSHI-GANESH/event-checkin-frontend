import React from "react";
import QRCodeDisplay from "./QRCodeDisplay.jsx";

const RegistrationSuccess = ({ userData, onReset }) => (
  <div className="text-center bg-white p-8 rounded-xl shadow-md animate-fade-in">
    <h2 className="text-2xl font-bold text-green-600 mb-4">
      Registration Successful!
    </h2>
    <p className="text-gray-600 mb-6">
      Present this QR code at the event for check-in.
    </p>
    {userData && userData.id && <QRCodeDisplay userId={userData.id} />}
    <button
      onClick={onReset}
      className="mt-8 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
    >
      Register Another Person
    </button>
  </div>
);

export default RegistrationSuccess;
