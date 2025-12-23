import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Map path → page title
  const pageTitleMap = {
    "/dashboard": "Dashboard",
    "/adminDashboard": "Admin Dashboard",
  };

  const pageTitle = pageTitleMap[location.pathname] || "Dashboard";

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">
      
      {/* LEFT — Logo */}
      <div className="text-xl font-bold text-blue-600">
        MyApp
      </div>

      {/* CENTER — Page title */}
      <div className="text-lg font-medium text-gray-700">
        {pageTitle}
      </div>

      {/* RIGHT — User + Logout */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600 capitalize">
          {user?.name || user?.role}
        </span>

        <button
          onClick={handleLogout}
          className="px-3 py-1 rounded-md text-sm font-medium
                     text-white bg-red-500 hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
