import { useEffect, useState } from "react";
import { adminGetPatients } from "../../services/api";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    adminGetPatients().then(res => setPatients(res.data.patients || []));
  }, []);

  return (
    <div>
      <h3 className="font-semibold mb-3">All Patients</h3>

      {patients.map(p => (
        <div key={p._id} className="p-4 border rounded mb-4 bg-white shadow-sm">
          <div className="font-medium text-lg">{p.name} — {p.email}</div>

          <div className="mt-2 text-sm text-gray-700">
            <b>Total Blood Requests:</b> {p.requests.length}
          </div>

          {/* Requests List */}
          <ul className="mt-2 space-y-1">
            {p.requests.map((req, index) => (
              <li key={index} className="text-sm bg-gray-100 p-2 rounded flex justify-between">
                <span>
                  {req.bloodGroup} — 
                  <span className={`
                    ml-2 px-2 py-1 text-xs rounded 
                    ${req.status === "approved" ? "bg-green-200 text-green-800" :
                      req.status === "rejected" ? "bg-red-200 text-red-800" :
                      "bg-yellow-200 text-yellow-800"}
                  `}>
                    {req.status}
                  </span>
                </span>
                <span className="text-gray-600">
                  {new Date(req.createdAt).toLocaleDateString()}
                </span>
              </li>
            ))}
            {p.requests.length === 0 && (
              <li className="text-sm text-gray-500">No requests yet.</li>
            )}
          </ul>

        </div>
      ))}
    </div>
  );
}
