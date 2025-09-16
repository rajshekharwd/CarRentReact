export default function Maintenance() {
  return (
    <>
      <div id="maintenance-section" className="content-section" >
                <div className="dashboard-card">
                    <div className="dashboard-card-header">
                        <h5 className="dashboard-card-title">Maintenance Schedule</h5>
                        <button className="btn btn-primary">
                            <i className="bi bi-plus-lg me-2"></i>Schedule Maintenance
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Car Details</th>
                                    <th>Service Type</th>
                                    <th>Due Date</th>
                                    <th>Status</th>
                                    <th>Cost Estimate</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded me-3" style={{width: '40px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                🚗
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Honda City</div>
                                                <small className="text-muted">HR-01-AB-1234</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>Oil Change</td>
                                    <td>Jan 25, 2025</td>
                                    <td><span className="status-badge status-rented">Pending</span></td>
                                    <td>₹2,500</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-success">Complete</button>
                                            <button className="btn btn-sm btn-outline-warning">Reschedule</button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded me-3" style={{width: '40px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                🏎️
                                            </div>
                                            <div>
                                                <div className="fw-semibold">BMW X3</div>
                                                <small className="text-muted">MH-12-EF-9012</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>Full Service</td>
                                    <td>Jan 30, 2025</td>
                                    <td><span className="status-badge status-maintenance">In Progress</span></td>
                                    <td>₹15,000</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-success">Complete</button>
                                            <button className="btn btn-sm btn-outline-info">View Details</button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
    </>
  )}