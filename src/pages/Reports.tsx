export default function Reports() {
  return (
    <>
     <div id="reports-section" className="content-section" >
                <div className="row mb-4">
                    <div className="col-md-4 mb-3">
                        <div className="dashboard-card text-center">
                            <i className="bi bi-file-earmark-bar-graph text-primary" style={{fontSize: '3rem'}}></i>
                            <h5 className="mt-3">Revenue Report</h5>
                            <p className="text-muted">Monthly and yearly revenue analysis</p>
                            <button className="btn btn-outline-primary">Generate Report</button>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="dashboard-card text-center">
                            <i className="bi bi-car-front text-success" style={{fontSize: '3rem'}}></i>
                            <h5 className="mt-3">Fleet Utilization</h5>
                            <p className="text-muted">Car usage and availability metrics</p>
                            <button className="btn btn-outline-success">Generate Report</button>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="dashboard-card text-center">
                            <i className="bi bi-people text-warning" style={{fontSize: '3rem'}}></i>
                            <h5 className="mt-3">Customer Analytics</h5>
                            <p className="text-muted">Customer behavior and preferences</p>
                            <button className="btn btn-outline-warning">Generate Report</button>
                        </div>
                    </div>
                </div>
            </div>
    </>
  )} 