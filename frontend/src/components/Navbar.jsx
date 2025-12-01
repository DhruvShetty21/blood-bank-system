import { Link, useNavigate, useLocation } from "react-router-dom";
import { getToken, removeToken, getUserFromToken } from "../utils/auth";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLogged, setIsLogged] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = getToken();

    if (!token) {
      setIsLogged(false);
      setRole(null);
      return;
    }

    const user = getUserFromToken();
    setIsLogged(true);
    setRole(user?.role || null);
  }, [location.pathname]); // update on route change

  const handleLogout = () => {
    removeToken();
    setIsLogged(false);
    setRole(null);
    navigate("/login");
  };

  const hideAdmin =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <nav className="w-full bg-white shadow px-6 py-4 flex justify-between">
      <Link to="/" className="text-xl font-semibold text-red-600">
        Blood Bank
      </Link>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-red-600">Home</Link>

        {isLogged && (
          <Link to="/dashboard" className="hover:text-red-600">
            Dashboard
          </Link>
        )}

        {role === "admin" && !hideAdmin && (
          <Link
            to="/admin/requests"
            className="hover:text-red-600 font-semibold"
          >
            Admin Panel
          </Link>
        )}

        {!isLogged && (
          <>
            <Link to="/login" className="hover:text-red-600">Login</Link>
            <Link to="/register" className="hover:text-red-600">Register</Link>
          </>
        )}

        {isLogged && (
          <button
            onClick={handleLogout}
            className="px-3 py-1 border rounded hover:bg-gray-100"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
