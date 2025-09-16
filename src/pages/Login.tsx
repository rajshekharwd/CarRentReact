
import './login.css';


export default function Login() {
  return (
    <>
  
    <div className="loginbody">
 <div className="login-container">
        <div className="login-card">
            <div className="row g-0">
               
                <div className="col-lg-6">
                    <div className="login-image">
                        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='carGrad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ffffff;stop-opacity:0.9'/%3E%3Cstop offset='100%25' style='stop-color:%23ffffff;stop-opacity:0.7'/%3E%3C/linearGradient%3E%3C/defs%3E%3C!-- Car Body --%3E%3Cpath d='M80 180 Q85 160 100 155 L150 155 Q170 150 200 150 L250 150 Q270 150 290 155 L320 155 Q330 160 330 180 L330 220 Q330 230 320 230 L310 230 Q305 240 290 240 L270 240 Q255 240 250 230 L150 230 Q145 240 130 240 L110 240 Q95 240 90 230 L80 230 Q70 230 70 220 L70 180 Q70 170 80 180 Z' fill='url(%23carGrad)' stroke='%23ffffff' stroke-width='2'/%3E%3C!-- Windows --%3E%3Cpath d='M120 170 Q125 160 140 160 L180 160 Q190 160 190 170 L190 185 Q190 195 180 195 L140 195 Q130 195 130 185 L120 185 Q120 175 120 170 Z' fill='%23e6f3ff' stroke='%23ffffff' stroke-width='1'/%3E%3Cpath d='M210 170 Q215 160 230 160 L270 160 Q280 160 280 170 L280 185 Q280 195 270 195 L230 195 Q220 195 220 185 L210 185 Q210 175 210 170 Z' fill='%23e6f3ff' stroke='%23ffffff' stroke-width='1'/%3E%3C!-- Wheels --%3E%3Ccircle cx='130' cy='230' r='25' fill='%23333333' stroke='%23ffffff' stroke-width='3'/%3E%3Ccircle cx='270' cy='230' r='25' fill='%23333333' stroke='%23ffffff' stroke-width='3'/%3E%3Ccircle cx='130' cy='230' r='15' fill='%23666666'/%3E%3Ccircle cx='270' cy='230' r='15' fill='%23666666'/%3E%3C!-- Headlights --%3E%3Cellipse cx='325' cy='175' rx='8' ry='12' fill='%23ffffcc' stroke='%23ffffff' stroke-width='1'/%3E%3C!-- Grille --%3E%3Crect x='315' y='185' width='15' height='8' fill='%23cccccc' stroke='%23ffffff' stroke-width='1'/%3E%3C!-- Door Handle --%3E%3Crect x='200' y='185' width='8' height='3' fill='%23cccccc'/%3E%3C!-- Brand Text --%3E%3Ctext x='200' y='120' font-family='Arial, sans-serif' font-size='24' font-weight='bold' text-anchor='middle' fill='%23ffffff'%3ECarRent%3C/text%3E%3Ctext x='200' y='140' font-family='Arial, sans-serif' font-size='12' text-anchor='middle' fill='%23ffffff' opacity='0.8'%3EPremium Car Rental%3C/text%3E%3C/svg%3E" 
                             alt="CarRent" className="car-image"/>
                    </div>
                </div>

                
                <div className="col-lg-6">
                    <div className="form-section">
                        <h1 className="brand-title">CarRent</h1>
                        <p className="brand-subtitle">Welcome back! Please sign in to continue</p>

                        <form id="loginForm">
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
                            </div>

                            <div className="mb-3 d-flex justify-content-between align-items-center">
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="remember" />
                                    <label className="form-check-label" htmlFor="remember">
                                        Remember me
                                    </label>
                                </div>
                                <a href="#" className="forgot-link">Forgot Password?</a>
                            </div>

                            <button type="submit" className="btn btn-login">
                                Sign In
                            </button>
                        </form>

                        <hr className="my-4" />
                        
                        <div className="text-center">
                            <p className="text-muted mb-0">Don't have an account? 
                                <a href="#" className="forgot-link">Sign up here</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </div>
      </>
    
  );
}