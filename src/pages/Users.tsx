export default function Users() {
  return (
    <div id="customers-section" className="content-section" >
                <div className="dashboard-card">
                    <div className="dashboard-card-header">
                      
                        <div className="d-flex gap-2">
                            <input type="search" className="form-control" placeholder="Search customers..." style={{width: '250px'}}/>
                            <button className="btn btn-primary">
                                <i className="bi bi-person-plus me-2"></i>Add Customer
                            </button>
                        </div>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Customer Details</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Total Bookings</th>
                                    <th>Total Spent</th>
                                    <th>Last Booking</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3" style={{width: '40px', height: '40px'}}>
                                                RK
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Rahul Kumar</div>
                                                <small className="text-muted">ID: #CUST001</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>+91 98765 43210</td>
                                    <td>rahul@email.com</td>
                                    <td><span className="badge bg-info">12</span></td>
                                    <td className="fw-semibold">₹45,000</td>
                                    <td>15 Jan 2025</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-primary">View</button>
                                            <button className="btn btn-sm btn-outline-warning">Edit</button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center me-3" style={{width: '40px', height: '40px'}}>
                                                PS
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Priya Sharma</div>
                                                <small className="text-muted">ID: #CUST002</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>+91 87654 32109</td>
                                    <td>priya@email.com</td>
                                    <td><span className="badge bg-info">8</span></td>
                                    <td className="fw-semibold">₹32,000</td>
                                    <td>20 Jan 2025</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-primary">View</button>
                                            <button className="btn btn-sm btn-outline-warning">Edit</button>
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