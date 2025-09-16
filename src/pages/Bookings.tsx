export default function Bookings() {
  return (
     <div id="bookings-section" className="content-section">
                <div className="dashboard-card">
                    <div className="dashboard-card-header">
                        <h5 className="dashboard-card-title">Booking Management</h5>
                        <button className="btn btn-primary">
                            <i className="bi bi-plus-lg me-2"></i>New Booking
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Booking ID</th>
                                    <th>Customer</th>
                                    <th>Car</th>
                                    <th>Duration</th>
                                    <th>Total Amount</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#BK001</td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2" style={{width: '35px', height: '35px', fontSize: "0.8rem"}}>
                                                RK
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Rahul Kumar</div>
                                                <small className="text-muted">+91 98765 43210</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <div className="fw-semibold">Honda City</div>
                                            <small className="text-muted">HR-01-AB-1234</small>
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <div className="fw-semibold">3 Days</div>
                                            <small className="text-muted">Jan 15 - Jan 18</small>
                                        </div>
                                    </td>
                                    <td className="fw-semibold">₹7,500</td>
                                    <td><span className="status-badge status-active">Active</span></td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-info">View</button>
                                            <button className="btn btn-sm btn-outline-warning">Modify</button>
                                            <button className="btn btn-sm btn-outline-danger">Cancel</button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>#BK002</td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center me-2" style={{width: '35px', height: '35px', fontSize: "0.8rem"}}>
                                                PS
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Priya Sharma</div>
                                                <small className="text-muted">+91 87654 32109</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <div className="fw-semibold">Toyota Innova</div>
                                            <small className="text-muted">DL-02-CD-5678</small>
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <div className="fw-semibold">5 Days</div>
                                            <small className="text-muted">Jan 20 - Jan 25</small>
                                        </div>
                                    </td>
                                    <td className="fw-semibold">₹21,000</td>
                                    <td><span className="status-badge status-available">Confirmed</span></td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-info">View</button>
                                            <button className="btn btn-sm btn-outline-warning">Modify</button>
                                            <button className="btn btn-sm btn-outline-danger">Cancel</button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
  );
}