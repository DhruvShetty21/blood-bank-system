import { useEffect, useState } from "react";
import { getProfile } from "../services/api";
import { getToken, removeToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate("/login");
      return;
    }
    (async () => {
      try {
        const res = await getProfile();
        setUser(res.data.user || res.data);
      } catch (err) {
        console.error("Profile fetch failed:", err);
        removeToken();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-2">{user?.name || "User"}</h1>
        <p className="text-gray-600 mb-1"><strong>Email:</strong> {user?.email}</p>
        <p className="text-gray-600"><strong>Role:</strong> {user?.role}</p>

        <div className="mt-4 flex gap-3">
          <button onClick={() => navigate("/request-blood")} className="bg-yellow-500 px-3 py-1 rounded">Request Blood</button>
          <button onClick={() => navigate("/donate")} className="bg-green-600 text-white px-3 py-1 rounded">Donate</button>
          <button onClick={() => navigate("/profile")} className="px-3 py-1 border rounded">Edit Profile</button>
        </div>
      </div>
    </div>
  );
}
