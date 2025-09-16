export default function Setting() {
  return (
       <>
         <div id="settings-section" className="content-section" >
                <div className="dashboard-card">
                    <div className="dashboard-card-header">
                        <h5 className="dashboard-card-title">System Settings</h5>
                    </div>
                    <div className="row">
                        <div className="col-md-6">
                            <h6>General Settings</h6>
                            <div className="mb-3">
                                <label className="form-label">Company Name</label>
                                <input type="text" className="form-control" value="CarRent Pro" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Contact Email</label>
                                <input type="email" className="form-control" value="admin@carrent.com" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Phone Number</label>
                                <input type="tel" className="form-control" value="+91 98765 43210" />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <h6>Pricing Settings</h6>
                            <div className="mb-3">
                                <label className="form-label">Late Return Penalty (%)</label>
                                <input type="number" className="form-control" value="10" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Security Deposit (%)</label>
                                <input type="number" className="form-control" value="20" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Tax Rate (%)</label>
                                <input type="number" className="form-control" value="18" />
                            </div>
                        </div>
                    </div>
                    <div className="mt-4">
                        <button className="btn btn-primary">Save Settings</button>
                        <button className="btn btn-outline-secondary ms-2">Reset to Default</button>
                    </div>
                </div>
            </div>
       </>
)}