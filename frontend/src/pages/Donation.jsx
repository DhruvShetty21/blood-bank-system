import { useEffect, useState } from "react";
import { addDonation, getMyDonations } from "../services/api";

export default function Donation() {
  const [bloodGroup, setBloodGroup] = useState("A+");
  const [units, setUnits] = useState(1);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadDonations = async () => {
    try {
      const res = await getMyDonations();
      setDonations(res.data.donations);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadDonations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDonation({ bloodGroup, units });
      await loadDonations();
    } catch (err) {
      alert("Add donation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Donate Blood</h2>

      <form onSubmit={handleSubmit} className="flex gap-3 items-center">
        <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} className="border px-3 py-2 rounded">
          {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bg => <option key={bg} value={bg}>{bg}</option>)}
        </select>

        <input
          type="number"
          min="1"
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="border px-3 py-2 rounded w-24"
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded" disabled={loading}>
          {loading ? "Adding..." : "Add"}
        </button>
      </form>

      <h3 className="mt-6 font-semibold">My Donation History</h3>
      <ul className="mt-2 space-y-2">
        {donations.map(d => (
          <li key={d._id} className="p-3 border rounded bg-gray-50 flex justify-between">
            <div>
              <div className="font-medium">{d.bloodGroup} — {d.units} unit(s)</div>
              <div className="text-sm text-gray-600">{d.createdAt ? new Date(d.createdAt).toLocaleString() : ""}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
