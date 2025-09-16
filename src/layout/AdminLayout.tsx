import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AdminLayout() {
  return (
    <div >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main-content" id="mainContent">
        <Navbar />
        <main className="container-fluid p-4">
          <Outlet /> {/* Render child routes here */}
        </main>
      </div>
    </div>
  );
}
