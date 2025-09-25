import React from "react";

const ScanResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="mt-6 p-4 border rounded bg-gray-50 shadow">
      <h3 className="text-xl font-semibold mb-2">Check-In Result</h3>

      {/* Show API response message */}
      {result.message && (
        <p className="mb-3 text-green-600 font-medium">{result.message}</p>
      )}

      {/* Show user details if available */}
      {result.data ? (
        <div className="space-y-1">
          <p>
            <strong>Name:</strong> {result.data.name}
          </p>
          <p>
            <strong>Email:</strong> {result.data.email}
          </p>
          <p>
            <strong>Phone:</strong> {result.data.phone}
          </p>
          <p>
            <strong>Ticket Type:</strong> {result.data.ticketType}
          </p>
          <p>
            <strong>Checked In:</strong> {result.data.checkedIn ? "Yes" : "No"}
          </p>
        </div>
      ) : (
        <p className="text-red-500">No user data available</p>
      )}
    </div>
  );
};

export default ScanResult;
