import { useEffect, useState } from "react";
import { adminGetDonations } from "../../services/api";

export default function Donations() {
  const [donations, setDonations] = useState([]);
  useEffect(() => {
    adminGetDonations().then(res => setDonations(res.data.donations || []));
  }, []);
  return (
    <div>
      <h3 className="font-semibold mb-3">All Donations</h3>
      <ul className="space-y-2">
        {donations.map(d => (
          <li key={d._id} className="p-2 border rounded">
            {d.donor?.name || "Unknown"} — {d.bloodGroup} — {d.units} unit(s)
          </li>
        ))}
      </ul>
    </div>
  );
}
