import React from 'react'
import { useLocation, Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <section className="auth-content">
          <div className="auth-row">
            {/* Left Section */}
            <div className="auth-left-col">
              <a href="/" className="auth-logo-link">
                <h2>M. V. Kumar Masala</h2>
                <img
                  src="assets/images/logo.png "
                  alt="Logo"
                  className="auth-logo w-100"
                />
              </a>
              <h1 className="auth-title">Welcome to the Admin Panel</h1>
              <p className="auth-subtitle">
                <b>Log in to access your dashboard and manage the system efficiently.</b>
              </p>
            </div>

            {/* Login Form */}
            <div className="auth-right-col">
              <div className="auth-card">
                <h3 className="auth-form-title text-center">M. V. Kumar Masala</h3>
                <p className="auth-form-subtext">
                  New user? <a href="signup.html" className="auth-link">Create an account</a>
                </p>

                <form className="auth-form">
                  <div className="auth-form-group">
                    <label htmlFor="authEmail" className="auth-form-label">
                      <b>Enter your Email</b>
                    </label>
                    <input
                      type="email"
                      id="authEmail"
                      className="auth-form-input"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="auth-form-group">
                    <label htmlFor="authPassword" className="auth-form-label">
                      <b>Enter your Password</b>
                    </label>
                    <input
                      type="password"
                      id="authPassword"
                      className="auth-form-input"
                      placeholder="Enter your password"
                      required
                    />
                    <Link to="/web/admin/reset">
                      <div className="auth-form-helper">
                        <a href="forgot-password.html" className="auth-link auth-link-danger">
                          Forgot Password?
                        </a>
                      </div></Link>
                  </div>

                  <Link to="/web/admin/dashboard" className="auth-form-action">
                    <button type="submit" className="auth-btn auth-btn-primary">
                      Log In
                    </button>
                  </Link>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>


    </div>
  )
}

export default Login