import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar" id="sidebar">
      <div className="sidebar-brand">
        <h4>
          <i className="bi bi-car-front-fill me-2"></i>
          CarRent Pro
        </h4>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav flex-column">
          <li className="nav-item">
            <NavLink className="nav-link" to="/dashboard">
              <i className="bi bi-speedometer2"></i> Dashboard
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/cars">
              <i className="bi bi-car-front"></i> Cars Management
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/bookings" style={{position: 'relative'}}>
              <i className="bi bi-calendar-check"></i> Bookings
              <span className="notification-badge">3</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/users">
              <i className="bi bi-people"></i> Users
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/revenue">
              <i className="bi bi-graph-up"></i> Revenue
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/maintenance">
              <i className="bi bi-tools"></i> Maintenance
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/reports">
              <i className="bi bi-file-earmark-bar-graph"></i> Reports
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/settings">
              <i className="bi bi-gear"></i> Settings
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
