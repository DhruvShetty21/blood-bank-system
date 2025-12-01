import { Navigate } from "react-router-dom";
import { getToken, getUserFromToken } from "../utils/auth";

export default function AdminRoute({ children }) {
  const token = getToken();
  if (!token) return <Navigate to="/login" replace />;

  const user = getUserFromToken();
  if (!user || user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
