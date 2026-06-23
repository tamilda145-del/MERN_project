import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Login() {
  return (
    <div className="login-page">
      <div className="register-panel">
        <div className="register-top">
          <Link to="/" className="back-btn">← Back to home</Link>
          <div>
            <span className="eyebrow">Member access</span>
            <h2>Welcome back, member</h2>
            <p>Sign in to your exclusive member dashboard and unlock the content waiting for you.</p>
          </div>
        </div>

        <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Email" className="input-field" required />
          <input type="password" placeholder="Password" className="input-field" required />
          <button type="submit" className="login-btn">Enter Dashboard</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
