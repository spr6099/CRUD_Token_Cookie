import { Link, useNavigate, useLocation } from "react-router-dom";
import { sidebarMenu } from "../config/sidebarConfig";
import useAuth from "../hooks/useAuth";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col p-5">
      {/* Title */}
      <h3 className="text-xl font-semibold mb-6">
        {user?.role === "admin" ? "Admin Panel" : "User Portal"}
      </h3>

      {/* Menu */}
      <ul className="flex-1 space-y-2">
        {sidebarMenu[user?.role]?.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`block px-4 py-2 rounded-lg transition
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }
                `}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="mt-auto w-full px-4 py-2 rounded-lg text-left
                   text-red-400 hover:bg-gray-800 hover:text-red-300 transition"
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
