import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { BsChevronRight } from "react-icons/bs";

function App() {
  // State hooks for email, password, and toggle password visibility
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signed in with:", { email, password });
  };

  return (
    <div 
      className="container d-flex justify-content-center align-items-center min-vh-100" 
      style={{marginTop:"-30px"}}
    >
      <div 
        className="border border-5 border-light-4" 
        style={{ width: "750px", borderRadius: "5px", height:"500px" }}
      >
        <div className="card-body p-4">

          {/* Header */}
          <p className="text-center small mb-1">Sign in to Abstract</p>
          <p className="text-center text-primary small mb-4">
            <a href="#" className="text-decoration-none">
              Switch to agent sign-in
              <BsChevronRight className="fw-bold" style={{width:"10px"}}/>
            </a>
          </p>

          <div className="row g-1">

            {/* Sign in with Google */}
            <div className="col-md-5 text-start d-flex align-items-center justify-content-center">
              <button 
                className="btn btn-outline-light border w-100 d-flex align-items-center justify-content-center mb-md-5 shadow-sm" 
                style={{border: '#353b48', color:'#5F6368'}}
              >
                <img 
                  src="https://developers.google.com/identity/images/g-logo.png" 
                  alt="Google" 
                  className="me-2" 
                  style={{width:'20px'}}
                />
                Sign in with Google
              </button>
            </div>

            {/* Vertical divider */}
            <div className="col-md-2 d-flex align-items-center justify-content-center">
              <div className="vr h-100"></div>
            </div>

            {/* Email & Password Form */}
            <div className="col-md-5">
              <form onSubmit={handleSubmit}>
                
                {/* Email input */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* Password input with show/hide toggle */}
                <div className="mb-3 position-relative">
                  <label htmlFor="password" className="form-label fw-semibold">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <span
                    className="position-absolute end-0 translate-middle-y me-3"
                    style={{ cursor: "pointer", fontSize: "1.1rem", top:'48px' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                  </span>
                </div>

                {/* Forgot password link */}
                <div className="d-flex justify-content-start mb-3">
                  <a href="#" className="text-start fw-light text-black small">Forgot password?</a>
                </div>

                {/* Sign in button */}
                <button 
                  type="submit" 
                  className="btn text-white w-100 py-2" 
                  style={{backgroundColor:'#4C5FD5'}}
                >
                  Sign in
                </button>
              </form>
            </div>
          </div>

          {/* Footer links */}
          <div className=" mt-4" style={{ fontSize: "0.875rem" }}>
            <p className="mb-1">
              Emailed us for support? <a href="#" className="text-black">Get a password</a>
            </p>
            <p className="mb-0">
              New to Abstract? <a href="#" className="text-black">Sign up</a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
