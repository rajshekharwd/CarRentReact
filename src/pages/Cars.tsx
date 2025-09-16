

export default function Cars() {
  return (
       <div id="cars-section" className="content-section" >
                <div className="dashboard-card">
                    <div className="dashboard-card-header">
                        <h5 className="dashboard-card-title">Cars Management</h5>
                        <button className="btn btn-primary">
                            <i className="bi bi-plus-lg me-2"></i>Add New Car
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Car Details</th>
                                    <th>Registration</th>
                                    <th>Status</th>
                                    <th>Rate/Day</th>
                                    <th>Last Service</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded me-3" style={{width: '50px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                🚗
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Honda City</div>
                                                <small className="text-muted">Sedan • 2022</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>HR-01-AB-1234</td>
                                    <td><span className="status-badge status-available">Available</span></td>
                                    <td className="fw-semibold">₹2,500</td>
                                    <td>15 Dec 2024</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-primary">Edit</button>
                                            <button className="btn btn-sm btn-outline-danger">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded me-3" style={{width: '50px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                🚙
                                            </div>
                                            <div>
                                                <div className="fw-semibold">Toyota Innova</div>
                                                <small className="text-muted">SUV • 2021</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>DL-02-CD-5678</td>
                                    <td><span className="status-badge status-rented">Rented</span></td>
                                    <td className="fw-semibold">₹4,200</td>
                                    <td>10 Nov 2024</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-primary">Edit</button>
                                            <button className="btn btn-sm btn-outline-danger">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded me-3" style={{width: '50px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                🏎️
                                            </div>
                                            <div>
                                                <div className="fw-semibold">BMW X3</div>
                                                <small className="text-muted">Luxury SUV • 2023</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>MH-12-EF-9012</td>
                                    <td><span className="status-badge status-maintenance">Maintenance</span></td>
                                    <td className="fw-semibold">₹8,500</td>
                                    <td>25 Oct 2024</td>
                                    <td>
                                        <div className="btn-group">
                                            <button className="btn btn-sm btn-outline-primary">Edit</button>
                                            <button className="btn btn-sm btn-outline-danger">Delete</button>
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