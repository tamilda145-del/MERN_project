import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Register from "./register";
import Login from "./login";
import logo from "./image.jpeg";

function Home() {
  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 32;
      const y = (event.clientY / window.innerHeight - 0.5) * 32;
      document.documentElement.style.setProperty("--mouse-x", x + "deg");
      document.documentElement.style.setProperty("--mouse-y", y + "deg");
      document.documentElement.style.setProperty("--glow-x", event.clientX + "px");
      document.documentElement.style.setProperty("--glow-y", event.clientY + "px");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="page">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-badge">C</span>
          <div>
            <h1>Coolraj Fan Club</h1>
            <p>Exclusive content. Insider access. Member community.</p>
          </div>
        </div>

        <div className="nav-actions">
          <Link to="/login">
            <button className="secondary-btn">Login</button>
          </Link>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Members only</span>
          <h2>Join the inner circle of Coolraj culture.</h2>
          <p>Get exclusive behind-the-scenes content, early access to updates, and connect with the community of true fans. Premium membership unlocks what others can't see.</p>

          <div className="hero-actions">
            <Link to="/register">
              <button className="primary-btn">Claim Your Access</button>
            </Link>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span>500+</span>
              <p>members strong</p>
            </div>
            <div className="stat-card">
              <span>24/7</span>
              <p>exclusive drops</p>
            </div>
            <div className="stat-card">
              <span>∞</span>
              <p>hidden content</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-chip">Fan club access</div>
            <img src={logo} alt="Coolraj spotlight" />
            <div className="visual-tag">Register + login</div>
          </div>
        </div>
      </main>

      <section className="features">
        <article className="feature-item">
          <h3>Exclusive Content</h3>
          <p>BTS shots, personal stories, and insider drops only members see.</p>
        </article>
        <article className="feature-item">
          <h3>Instant Access</h3>
          <p>One registration. Secure login. Straight to your member dashboard.</p>
        </article>
        <article className="feature-item">
          <h3>Community</h3>
          <p>Connect with verified fans. Be part of something real.</p>
        </article>
      </section>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
