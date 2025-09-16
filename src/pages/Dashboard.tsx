export default function Dashboard() {
  return (
    <div id="dashboard-section" className="content-section">
      {/* Stats Row */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="stats-card fade-in">
            <div
              className="stats-card-icon"
              style={{ background: "linear-gradient(45deg, var(--primary-color), #3b82f6)" }}
            >
              <i className="bi bi-car-front-fill"></i>
            </div>
            <div className="stats-card-value">127</div>
            <div className="stats-card-label">Total Cars</div>
            <div className="stats-card-change text-success">
              <i className="bi bi-arrow-up me-1"></i>12% vs last month
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="stats-card fade-in" style={{ animationDelay: "0.1s" }}>
            <div
              className="stats-card-icon"
              style={{ background: "linear-gradient(45deg, var(--success-color), #22c55e)" }}
            >
              <i className="bi bi-calendar-check-fill"></i>
            </div>
            <div className="stats-card-value">89</div>
            <div className="stats-card-label">Active Bookings</div>
            <div className="stats-card-change text-success">
              <i className="bi bi-arrow-up me-1"></i>8% vs last month
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="stats-card fade-in" style={{ animationDelay: "0.2s" }}>
            <div
              className="stats-card-icon"
              style={{ background: "linear-gradient(45deg, var(--warning-color), #fbbf24)" }}
            >
              <i className="bi bi-currency-dollar"></i>
            </div>
            <div className="stats-card-value">₹2.4L</div>
            <div className="stats-card-label">Monthly Revenue</div>
            <div className="stats-card-change text-success">
              <i className="bi bi-arrow-up me-1"></i>15% vs last month
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="stats-card fade-in" style={{ animationDelay: "0.3s" }}>
            <div
              className="stats-card-icon"
              style={{ background: "linear-gradient(45deg, var(--danger-color), #f87171)" }}
            >
              <i className="bi bi-people-fill"></i>
            </div>
            <div className="stats-card-value">1,247</div>
            <div className="stats-card-label">Total Customers</div>
            <div className="stats-card-change text-success">
              <i className="bi bi-arrow-up me-1"></i>23% vs last month
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row mb-4">
        <div className="col-xl-8 mb-4">
          <div className="dashboard-card slide-in">
            <div className="dashboard-card-header">
              <h5 className="dashboard-card-title">Revenue Overview</h5>
              <div className="btn-group" role="group">
                <input
                  type="radio"
                  className="btn-check"
                  name="chartPeriod"
                  id="week"
                  autoComplete="off"
                  defaultChecked
                />
                <label className="btn btn-outline-primary btn-sm" htmlFor="week">
                  Week
                </label>
                <input type="radio" className="btn-check" name="chartPeriod" id="month" autoComplete="off" />
                <label className="btn btn-outline-primary btn-sm" htmlFor="month">
                  Month
                </label>
                <input type="radio" className="btn-check" name="chartPeriod" id="year" autoComplete="off" />
                <label className="btn btn-outline-primary btn-sm" htmlFor="year">
                  Year
                </label>
              </div>
            </div>
            {/* <canvas id="revenueChart" height="100"></canvas> */}
          </div>
        </div>

        <div className="col-xl-4 mb-4">
          <div className="dashboard-card slide-in" style={{ animationDelay: "0.2s" }}>
            <div className="dashboard-card-header">
              <h5 className="dashboard-card-title">Car Status Distribution</h5>
            </div>
            {/* <canvas id="carStatusChart" height="200"></canvas> */}
          </div>
        </div>
      </div>

      {/* Recent Activities and Quick Actions */}
      <div className="row">
        <div className="col-xl-6 mb-4">
          <div className="dashboard-card slide-in">
            <div className="dashboard-card-header">
              <h5 className="dashboard-card-title">Recent Bookings</h5>
              <a href="#" className="btn btn-outline-primary btn-sm">
                View All
              </a>
            </div>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Car</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                          style={{ width: "40px", height: "40px" }}
                        >
                          <i className="bi bi-person-fill"></i>
                        </div>
                        <div>
                          <div className="fw-semibold">Rahul Kumar</div>
                          <small className="text-muted">rahul@email.com</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="bg-light rounded me-2"
                          style={{
                            width: "40px",
                            height: "30px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          🚗
                        </div>
                        <div>
                          <div className="fw-semibold">Honda City</div>
                          <small className="text-muted">HR-01-AB-1234</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge status-active">Active</span>
                    </td>
                    <td className="fw-semibold">₹3,500</td>
                  </tr>

                  <tr>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center me-3"
                          style={{ width: "40px", height: "40px" }}
                        >
                          <i className="bi bi-person-fill"></i>
                        </div>
                        <div>
                          <div className="fw-semibold">Priya Sharma</div>
                          <small className="text-muted">priya@email.com</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="bg-light rounded me-2"
                          style={{
                            width: "40px",
                            height: "30px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          🚙
                        </div>
                        <div>
                          <div className="fw-semibold">Toyota Innova</div>
                          <small className="text-muted">DL-02-CD-5678</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge status-active">Active</span>
                    </td>
                    <td className="fw-semibold">₹4,200</td>
                  </tr>

                  <tr>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center me-3"
                          style={{ width: "40px", height: "40px" }}
                        >
                          <i className="bi bi-person-fill"></i>
                        </div>
                        <div>
                          <div className="fw-semibold">Amit Singh</div>
                          <small className="text-muted">amit@email.com</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="bg-light rounded me-2"
                          style={{
                            width: "40px",
                            height: "30px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          🏎️
                        </div>
                        <div>
                          <div className="fw-semibold">BMW X3</div>
                          <small className="text-muted">MH-12-EF-9012</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge status-rented">Completed</span>
                    </td>
                    <td className="fw-semibold">₹8,500</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-xl-6 mb-4">
          <div className="dashboard-card slide-in" style={{ animationDelay: "0.2s" }}>
            <div className="dashboard-card-header">
              <h5 className="dashboard-card-title">Quick Actions</h5>
            </div>
            <div className="row g-3">
              <div className="col-6">
                <button className="btn btn-primary w-100 quick-action-btn">
                  <i className="bi bi-plus-lg me-2"></i>Add New Car
                </button>
              </div>
              <div className="col-6">
                <button className="btn btn-success w-100 quick-action-btn">
                  <i className="bi bi-calendar-plus me-2"></i>New Booking
                </button>
              </div>
              <div className="col-6">
                <button className="btn btn-warning w-100 quick-action-btn">
                  <i className="bi bi-tools me-2"></i>Schedule Service
                </button>
              </div>
              <div className="col-6">
                <button className="btn btn-info w-100 quick-action-btn">
                  <i className="bi bi-person-plus me-2"></i>Add Customer
                </button>
              </div>
            </div>

            {/* Fleet Status */}
            <div className="mt-4">
              <h6 className="fw-semibold mb-3">Fleet Status Overview</h6>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="small fw-semibold">Available Cars</span>
                  <span className="small text-muted">78/127</span>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-success" role="progressbar" style={{ width: "61%" }}></div>
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="small fw-semibold">Rented Cars</span>
                  <span className="small text-muted">35/127</span>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-primary" role="progressbar" style={{ width: "28%" }}></div>
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="small fw-semibold">Under Maintenance</span>
                  <span className="small text-muted">14/127</span>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-warning" role="progressbar" style={{ width: "11%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
