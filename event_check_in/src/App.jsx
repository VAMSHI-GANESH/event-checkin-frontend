import { useState } from "react";
// Correct paths: use `./components/...` because App.jsx is in the src folder
import RegistrationForm from "./components/registration/RegistrationForm.jsx";
import CheckInInterface from "./components/checkin/CheckInInterface.jsx";
import AdminDashboard from "./components/dashboard/AdminDashboard.jsx";
import Header from "./components/common/Header.jsx";

export default function App() {
  const [page, setPage] = useState("register");

  const renderPage = () => {
    switch (page) {
      case "register":
        return <RegistrationForm />;
      case "checkin":
        return <CheckInInterface />;
      case "dashboard":
        return <AdminDashboard />;
      default:
        return <RegistrationForm />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header page={page} setPage={setPage} />
      <main className="flex justify-center items-start p-4 sm:p-6 md:p-8">
        {renderPage()}
      </main>
    </div>
  );
}
