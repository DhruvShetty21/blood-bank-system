import { useEffect, useState } from "react";
import { createBloodRequest, getMyRequests } from "../services/api";

export default function BloodRequest() {
  const [bloodGroup, setBloodGroup] = useState("A+");
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadRequests = async () => {
    try {
      const res = await getMyRequests();
      setRequests(res.data.requests);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createBloodRequest({ bloodGroup });
      await loadRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Request Blood</h2>

      <form onSubmit={handleSubmit} className="flex gap-3 items-center">
        <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} className="border px-3 py-2 rounded">
          {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bg => <option key={bg} value={bg}>{bg}</option>)}
        </select>
        <button className="bg-yellow-500 px-4 py-2 rounded" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      <h3 className="mt-6 font-semibold">My Requests</h3>
      <ul className="mt-2 space-y-2">
        {requests.map(r => (
          <li key={r._id} className="p-3 border rounded bg-gray-50 flex justify-between items-center">
            <div>
              <div className="font-medium">{r.bloodGroup}</div>
              <div className="text-sm text-gray-600">{r.createdAt ? new Date(r.createdAt).toLocaleString() : ""}</div>
            </div>
            <div>
              <span className={`px-2 py-1 rounded text-sm ${r.status === "approved" ? "bg-green-100 text-green-800" : r.status === "rejected" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"}`}>
                {r.status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
