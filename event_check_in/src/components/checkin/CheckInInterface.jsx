// src/components/checkin/CheckInInterface.jsx

import React, { useState } from "react";
import LoadingSpinner from "../common/LoadingSpinner.jsx";
import ScanResult from "./ScanResult.jsx";
import { checkInUser } from "../../services/apiService.js";
import { QrReader } from "react-qr-reader";
import Notification from "../common/Notification.jsx";

const CheckInInterface = () => {
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleScan = async (result, error) => {
    if (result && result.text && !loading) {
      setLoading(true);
      setNotification(null);

      try {
        const response = await checkInUser(result.text);
        setScanResult(response.data);
        setNotification({
          message: "User checked in successfully!",
          type: "success",
        });
      } catch (err) {
        setNotification({
          message: err.message || "Check-in failed.",
          type: "error",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleError = (err) => {
    console.error(err);
    setNotification({
      message:
        "Failed to access camera. Please check your browser permissions.",
      type: "error",
    });
  };

  return (
    <div className="flex flex-col items-center p-8 space-y-8 bg-gray-100 min-h-screen">
      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-gray-800">
          Event Check-in
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Scan the attendee's QR code to check them in.
        </p>
        <div className="relative w-full h-96 bg-gray-900 rounded-lg overflow-hidden border-4 border-blue-500 shadow-inner">
          {/* Your QrReader and LoadingSpinner logic goes here */}
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75">
              <LoadingSpinner />
            </div>
          ) : (
            <QrReader
              onResult={handleScan}
              onError={handleError}
              style={{ width: "100%", height: "100%" }}
              constraints={{ facingMode: "environment" }}
            />
          )}
        </div>
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
          />
        )}
      </div>
      {scanResult && <ScanResult user={scanResult} />}
    </div>
  );
};

export default CheckInInterface;
