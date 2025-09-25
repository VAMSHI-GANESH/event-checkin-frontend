// src/components/dashboard/AdminDashboard.jsx
import React, { useState, useEffect, useCallback } from "react";
import LoadingSpinner from "../common/LoadingSpinner.jsx";
import StatsCard from "./StatsCard.jsx";
import AttendeeTable from "./AttendeeTable.jsx";
import { getStats, getAllUsers } from "../../services/apiService.js";
import Notification from "../common/Notification.jsx";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRegistered: 0,
    totalCheckedIn: 0,
    checkInRate: 0,
  });
  // Initialize `users` with an empty array to prevent the error
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setNotification(null);
    try {
      const statsResponse = await getStats();
      const usersResponse = await getAllUsers();

      setStats(statsResponse.data);
      // Ensure the data from the API is an array before setting the state
      if (Array.isArray(usersResponse.data)) {
        setUsers(usersResponse.data);
      } else {
        console.error(
          "API response for users is not an array:",
          usersResponse.data
        );
        setUsers([]); // Fallback to an empty array
      }
    } catch (error) {
      setNotification({ message: error.message, type: "error" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
          />
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard title="Total Registered" value={stats.totalRegistered} />
          <StatsCard title="Total Checked-In" value={stats.totalCheckedIn} />
          <StatsCard
            title="Check-in Rate"
            value={`${stats.checkInRate.toFixed(2)}%`}
          />
        </div>
        {/* The map function will now always work because `users` is guaranteed to be an array */}
        <AttendeeTable attendees={users} onCheckInSuccess={fetchData} />
      </div>
    </div>
  );
};

export default AdminDashboard;
