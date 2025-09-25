import React from "react";

const NavLink = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      active
        ? "bg-blue-600 text-white shadow"
        : "text-gray-300 hover:bg-blue-700 hover:text-white"
    }`}
  >
    {children}
  </button>
);

const Header = ({ page, setPage }) => (
  <header className="bg-blue-800 shadow-lg">
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center">
          <span className="text-white font-bold text-xl">EventCheck</span>
        </div>
        <div className="flex space-x-2">
          <NavLink
            active={page === "register"}
            onClick={() => setPage("register")}
          >
            Register
          </NavLink>
          <NavLink
            active={page === "checkin"}
            onClick={() => setPage("checkin")}
          >
            Check-in
          </NavLink>
          <NavLink
            active={page === "dashboard"}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </NavLink>
        </div>
      </div>
    </nav>
  </header>
);

export default Header;
