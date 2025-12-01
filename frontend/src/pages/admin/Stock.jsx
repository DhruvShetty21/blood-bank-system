import { useEffect, useState } from "react";
import { adminGetStock } from "../../services/api";

export default function Stock() {
  const [stock, setStock] = useState([]);
  useEffect(() => {
    adminGetStock().then(res => setStock(res.data.stock || []));
  }, []);
  return (
    <div>
      <h3 className="font-semibold mb-3">Blood Stock</h3>
      <ul className="space-y-2">
        {stock.map(s => (
          <li key={s._id} className="p-2 border rounded">{s._id} → {s.totalUnits} units</li>
        ))}
      </ul>
    </div>
  );
}
