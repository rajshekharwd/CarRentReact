export default function Revenue() {
  return (
    <>
    <div id="revenue-section" className="content-section" >
                <div className="row mb-4">
                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="stats-card">
                            <div className="stats-card-icon" style={{background: "linear-gradient(45deg, var(--success-color), #22c55e)"}}>
                                <i className="bi bi-currency-rupee"></i>
                            </div>
                            <div className="stats-card-value">₹2.4L</div>
                            <div className="stats-card-label">This Month</div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="stats-card">
                            <div className="stats-card-icon" style={{background: "linear-gradient(45deg, var(--primary-color), #3b82f6)"}}>
                                <i className="bi bi-graph-up"></i>
                            </div>
                            <div className="stats-card-value">₹28.5L</div>
                            <div className="stats-card-label">This Year</div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="stats-card">
                            <div className="stats-card-icon" style={{background: "linear-gradient(45deg, var(--warning-color), #fbbf24)"}}>
                                <i className="bi bi-wallet2"></i>
                            </div>
                            <div className="stats-card-value">₹85,000</div>
                            <div className="stats-card-label">Average Monthly</div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="stats-card">
                            <div className="stats-card-icon" style={{background: 'linear-gradient(45deg, var(--danger-color), #f87171)'}}>
                                <i className="bi bi-percent"></i>
                            </div>
                            <div className="stats-card-value">15%</div>
                            <div className="stats-card-label">Growth Rate</div>
                        </div>
                    </div>
                </div>
                <div className="dashboard-card">
                    <div className="dashboard-card-header">
                        <h5 className="dashboard-card-title">Revenue Analytics</h5>
                    </div>
                    <canvas id="revenueAnalyticsChart" height="80"></canvas>
                </div>
            </div>
    </>
  )
}
