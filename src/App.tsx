


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Bookings from "./pages/Bookings";
import Users from "./pages/Users";
import Login from "./pages/Login";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Revenue from "./pages/revenue";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Maintenance from "./pages/Maintenance";
export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Admin Layout */}
        <Route path="/" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="cars" element={<Cars />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="users" element={<Users />} />
          <Route path="revenue" element={<Revenue />} />
           <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="maintenance" element={<Maintenance />} /> 

        </Route>
      </Routes>
    </Router>
  );
}
