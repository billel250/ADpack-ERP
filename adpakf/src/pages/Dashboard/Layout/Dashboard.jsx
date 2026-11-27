import { useState } from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`dashboard-layout ${sidebarOpen ? "sidebar-open" : ""}`}>
      {/* Overlay to close sidebar on Backdrop click (mobile) */}
      {sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Passing state to Sidebar allows it to handle its own mobile classes */}
      <Sidebar isOpen={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="dashboard-content">
        {/* Mobile Header with Burger Button */}
        <div className="mobile-header">
           <button className="burger-btn" onClick={() => setSidebarOpen(true)}>
              <FaBars />
           </button>
           <span className="mobile-app-title">ADpack</span>
        </div>

        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;
