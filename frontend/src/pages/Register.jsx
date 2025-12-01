import { useState } from "react";
import { register_user } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("donor");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await register_user({ name, email, password, role });
      alert("Registered — please login");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={handleRegister} className="flex flex-col gap-3">
        <input value={name} onChange={(e) => setName(e.target.value)} required className="border px-3 py-2 rounded" placeholder="Full name" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} required className="border px-3 py-2 rounded" placeholder="Email" type="email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} required className="border px-3 py-2 rounded" placeholder="Password" type="password" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="border px-3 py-2 rounded">
          <option value="donor">Donor</option>
          <option value="patient">Patient</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="bg-red-600 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
}
