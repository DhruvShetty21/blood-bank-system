import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/api";
import { getToken } from "../utils/auth";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = getToken();

  useEffect(() => {
    const fetchUser = async () => {
      const res = await getProfile(token);
      setUser(res.data.user);
      setLoading(false);
    };
    fetchUser();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateProfile(token, user);
    alert("Profile updated");
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-48 text-lg font-medium">
        Loading...
      </div>
    );

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-md rounded-xl p-8 border">
      <h2 classname="text-2xl font-bold mb-6 text-center">My Profile</h2>

      <form onSubmit={handleUpdate} className="space-y-5">

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            value={user.name}
            onChange={(e) =>
              setUser((prev) => ({ ...prev, name: e.target.value }))
            }
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            value={user.email}
            disabled
            className="w-full border px-3 py-2 bg-gray-100 rounded-lg text-gray-600"
          />
        </div>

        {/* Role */}
        <div>
          <label className="block mb-1 font-medium">Role</label>
          <select
            value={user.role}
            onChange={(e) =>
              setUser((prev) => ({ ...prev, role: e.target.value }))
            }
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="donor">Donor</option>
            <option value="patient">Patient</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Update Button */}
        <button
          type="submit"
          className="
            w-full bg-blue-600 text-white py-2 rounded-lg 
            hover:bg-blue-700 transition 
            font-semibold
          "
        >
          Update Profile
        </button>

      </form>
    </div>
  );
}
