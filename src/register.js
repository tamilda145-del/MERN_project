import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Register() {
  return (
    <div className="login-page">
      <div className="register-panel">
        <div className="register-top">
          <Link to="/" className="back-btn">← Back to home</Link>
          <div>
            <span className="eyebrow">Join the club</span>
            <h2>Become a verified member</h2>
            <p>Get instant access to exclusive content, behind-the-scenes moments, and the verified community.</p>
          </div>
        </div>

        <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
          <input type="text" placeholder="Full name" className="input-field" required />
          <input type="number" placeholder="Age" className="input-field" min="13" required />
          <input type="tel" placeholder="Phone" className="input-field" required />
          <input type="email" placeholder="Email" className="input-field" required />
          <button type="submit" className="login-btn">Unlock Membership</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
