import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminRoute from "./components/AdminRoute";

import PrivateRoute from "./components/PrivateRoute";
import BloodRequest from "./pages/BloodRequest";
import Donation from "./pages/Donation";
import AdminLayout from "./pages/admin/AdminLayout";
import Requests from "./pages/admin/Requests";
import Donors from "./pages/admin/Donors";
import Patients from "./pages/admin/Patients";
import Donations from "./pages/admin/Donations";
import Stock from "./pages/admin/Stock";
import Profile from "./pages/Profile";
export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element = {<Profile />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/request-blood"
              element={
                <PrivateRoute>
                  <BloodRequest />
                </PrivateRoute>
              }
            />
            <Route
              path="/donate"
              element={
                <PrivateRoute>
                  <Donation />
                </PrivateRoute>
              }
            />
            <Route 
              path="/admin" 
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<Requests />} />
              <Route path="requests" element={<Requests />} />
              <Route path="donors" element={<Donors />} />
              <Route path="patients" element={<Patients />} />
              <Route path="donations" element={<Donations />} />
              <Route path="stock" element={<Stock />} />
            </Route>

          </Routes>
        </main>
      </div>
    </Router>
  );
}
