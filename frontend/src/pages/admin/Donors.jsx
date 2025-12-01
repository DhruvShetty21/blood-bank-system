import { useEffect, useState } from "react";
import { adminGetDonors } from "../../services/api";

export default function Donors() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    adminGetDonors().then(res => setDonors(res.data.donors || []));
  }, []);

  return (
    <div>
      <h3 className="font-semibold mb-3">All Donors</h3>

      {donors.map(d => (
        <div key={d._id} className="p-4 border rounded mb-4 bg-white shadow-sm">
          <div className="font-medium text-lg">{d.name} — {d.email}</div>

          <div className="mt-2 text-sm text-gray-700">
            <b>Total Donations:</b> {d.donations.length}
          </div>

          {/* Donation List */}
          <ul className="mt-2 space-y-1">
            {d.donations.map((don, index) => (
              <li key={index} className="text-sm bg-gray-100 p-2 rounded">
                {don.bloodGroup} — {don.units} units —
                <span className="text-gray-600">
                  {new Date(don.createdAt).toLocaleDateString()}
                </span>
              </li>
            ))}
            {d.donations.length === 0 && (
              <li className="text-sm text-gray-500">No donations yet.</li>
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
