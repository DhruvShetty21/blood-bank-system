import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="h-fit w-64 bg-gray-900 text-white flex flex-col p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

        <nav className="flex flex-col gap-4 text-lg">
          <Link
            to="/admin/requests"
            className="hover:text-red-400 transition"
          >
            Requests
          </Link>

          <Link
            to="/admin/donors"
            className="hover:text-red-400 transition"
          >
            Donors
          </Link>

          <Link
            to="/admin/patients"
            className="hover:text-red-400 transition"
          >
            Patients
          </Link>

          <Link
            to="/admin/donations"
            className="hover:text-red-400 transition"
          >
            Donations
          </Link>

          <Link
            to="/admin/stock"
            className="hover:text-red-400 transition"
          >
            Stock
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
