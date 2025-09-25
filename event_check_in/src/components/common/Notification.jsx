import React from "react";

const Notification = ({ message, type }) => {
  if (!message) return null;

  // Define Tailwind classes based on the notification type
  const baseClasses =
    "fixed bottom-5 left-1/2 -translate-x-1/2 px-8 py-4 rounded-lg shadow-2xl font-bold text-center z-50 text-xl md:text-2xl transition-transform duration-300 transform scale-100 animate-slide-in-up";
  const typeClasses = {
    // For success messages (e.g., registration successful)
    success: "bg-green-600 text-white",
    // For error messages (e.g., check-in failed, validation errors)
    error: "bg-red-600 text-white",
    // For informational messages
    info: "bg-blue-600 text-white",
  };

  return (
    <div
      className={`${baseClasses} ${typeClasses[type] || typeClasses.info}`}
      role="alert"
    >
      {message}
    </div>
  );
};

export default Notification;
