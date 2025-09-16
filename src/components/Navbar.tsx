

export default function Navbar() {
    const toggleSidebar = () =>{
            const sidebar = document.getElementById('sidebar');
            const mainContent = document.getElementById('mainContent');
            if (sidebar) {
                sidebar.classList.toggle('collapsed');
            }
            if (mainContent) {
                mainContent.classList.toggle('expanded');
            }
        }
  return (
   <>
     <header className="header d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
                <button className="btn btn-link d-md-none me-2" onClick={toggleSidebar}>
                    <i className="bi bi-list"></i>
                </button>
                <h1 className="header-title">Dashboard Overview</h1>
            </div>
            <div className="d-flex align-items-center">
                <div className="dropdown me-3">
                    <button className="btn btn-link position-relative" type="button" data-bs-toggle="dropdown">
                        <i className="bi bi-bell fs-5"></i>
                         
                        <span className="notification-badge">5</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end">
                        <li><a className="dropdown-item" href="#">New booking request</a></li>
                        <li><a className="dropdown-item" href="#">Car maintenance due</a></li>
                        <li><a className="dropdown-item" href="#">Payment received</a></li>
                    </ul>
                </div>
                <div className="dropdown">
                    <button className="btn btn-link d-flex align-items-center" type="button" data-bs-toggle="dropdown">
                        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%23475569'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E" alt="Profile" className="rounded-circle me-2" width="32" height="32" />
                        <span>Admin User</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end">
                        <li><a className="dropdown-item" href="#">Profile</a></li>
                        <li><a className="dropdown-item" href="#">Settings</a></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><a className="dropdown-item" href="#">Logout</a></li>
                    </ul>
                </div>
            </div>
        </header>
   </>
  );
}
