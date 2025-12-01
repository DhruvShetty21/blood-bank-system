import { useEffect, useState } from "react";
import { adminGetRequests, adminUpdateRequest } from "../../services/api";

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const load = async () => {
    const res = await adminGetRequests();
    setRequests(res.data.requests || []);
  };

  const updateStatus = async (id, status) => {
    await adminUpdateRequest(id, status);
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h3 className="font-semibold mb-3">All Blood Requests</h3>
      <div className="space-y-3">
        {requests.map(r => (
          <div key={r._id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <div className="font-medium flex items-center gap-2">
                {r.patient?.name || "Unknown"} — {r.bloodGroup}
                <span className={`
                  px-2 py-1 text-xs rounded 
                  ${r.status === "approved" ? "bg-green-200 text-green-800" :
                    r.status === "rejected" ? "bg-red-200 text-red-800" :
                    "bg-yellow-200 text-yellow-800"}
                `}>
                  {r.status}
                </span>
              </div>
              <div className="text-sm text-gray-600">{new Date(r.createdAt).toLocaleString()}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => updateStatus(r._id, "approved")} className="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
              <button onClick={() => updateStatus(r._id, "rejected")} className="px-3 py-1 bg-red-600 text-white rounded">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
