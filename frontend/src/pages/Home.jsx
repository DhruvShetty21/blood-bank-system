import { Link } from "react-router-dom";
import { getToken } from "../utils/auth";

export default function Home() {
  const token = getToken();

  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold mb-4">Welcome to the Blood Bank</h1>
      <p className="text-gray-600 mb-6">
        Request blood or donate to help save lives.
      </p>

      {!token ? (
        <div className="flex gap-3 justify-center">
          <Link className="px-4 py-2 bg-red-600 text-white rounded" to="/register">
            Register
          </Link>
          <Link className="px-4 py-2 border rounded" to="/login">
            Login
          </Link>
        </div>
      ) : (
        <div className="flex gap-3 justify-center">
          <Link className="px-4 py-2 bg-green-600 text-white rounded" to="/donate">
            Donate
          </Link>
          <Link className="px-4 py-2 bg-yellow-500 text-white rounded" to="/request-blood">
            Request Blood
          </Link>
        </div>
      )}
    </div>
  );
}
