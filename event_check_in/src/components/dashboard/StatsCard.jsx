import React from "react";

const StatsCard = ({ title, value, icon, color = { bg: "bg-gray-200" } }) => (
  <div className="bg-white p-6 rounded-xl shadow-md flex items-center">
    <div className={`rounded-full p-3 mr-4 ${color.bg}`}>{icon}</div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

export default StatsCard;
