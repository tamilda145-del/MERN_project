const fs = require("fs");
const path = require("path");

const replacements = {
  "src/App.js": `import React, { useEffect } from "react";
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
`,
  "src/register.js": `import React from "react";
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
`,
  "src/login.js": `import React from "react";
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
`,
  "src/App.css": `:root {
  --mouse-x: 0deg;
  --mouse-y: 0deg;
  --glow-x: 54%;
  --glow-y: 18%;
  --bg: #070b1a;
  --text: #eef2ff;
  --muted: #94a3b8;
  --accent: #60a5fa;
  --accent-strong: #7c3aed;
  --border: rgba(96, 165, 250, 0.22);
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: radial-gradient(circle at var(--glow-x) var(--glow-y), rgba(96, 165, 250, 0.18), transparent 18%),
    radial-gradient(circle at 90% 20%, rgba(168, 85, 247, 0.12), transparent 20%),
    linear-gradient(180deg, var(--bg) 0%, #080e1e 100%);
  color: var(--text);
}

button,
input {
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

.page {
  min-height: 100vh;
  position: relative;
}

.page::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 12% 12%, rgba(96, 165, 250, 0.14), transparent 18%),
    radial-gradient(circle at 85% 30%, rgba(168, 85, 247, 0.12), transparent 16%);
  pointer-events: none;
}

.navbar {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px 32px 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.brand-badge {
  width: 58px;
  height: 58px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--accent-strong), var(--accent));
  color: white;
  font-size: 24px;
  font-weight: 800;
}

.brand h1 {
  font-size: 1.15rem;
}

.brand p {
  color: var(--muted);
  font-size: 0.9rem;
}

.nav-actions {
  display: flex;
  gap: 14px;
}

.nav-btn {
  padding: 14px 28px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, var(--accent-strong), var(--accent));
  color: white;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.secondary-btn {
  padding: 14px 28px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text);
  cursor: pointer;
  transition: transform 0.18s ease, background-color 0.18s ease;
}

.nav-btn:hover,
.secondary-btn:hover {
  transform: translateY(-2px);
}

.hero {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 42px;
  max-width: 1180px;
  margin: 0 auto;
  padding: 56px 32px 40px;
}

.hero-copy {
  display: grid;
  gap: 26px;
}

.eyebrow {
  display: inline-flex;
  text-transform: uppercase;
  color: var(--accent);
  letter-spacing: 0.25em;
  font-size: 0.82rem;
}

.hero-copy h2 {
  font-size: clamp(3rem, 4vw, 4.4rem);
  line-height: 0.95;
}

.hero-copy p {
  color: var(--muted);
  max-width: 620px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 16px;
}

.primary-btn {
  padding: 18px 34px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, var(--accent-strong), var(--accent));
  color: white;
  font-weight: 700;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.stat-card {
  background: rgba(16, 28, 60, 0.9);
  border-radius: 28px;
  padding: 26px;
}

.stat-card span {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.stat-card p {
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.82rem;
}

.hero-visual {
  display: grid;
  align-items: center;
}

.visual-card {
  position: relative;
  overflow: hidden;
  border-radius: 36px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(10, 18, 34, 0.95));
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.visual-chip {
  position: absolute;
  top: 22px;
  left: 22px;
  padding: 10px 16px;
  border-radius: 999px;
  background: rgba(96, 165, 250, 0.12);
  color: #dbeafe;
  font-size: 0.82rem;
}

.visual-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.visual-tag {
  position: absolute;
  right: 22px;
  bottom: 22px;
  padding: 12px 18px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.86);
  color: white;
  font-size: 0.95rem;
}

.features {
  max-width: 1180px;
  margin: 0 auto 80px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: 0 32px 40px;
}

.feature-item {
  background: rgba(16, 28, 60, 0.9);
  border-radius: 28px;
  padding: 28px;
}

.feature-item h3 {
  margin-bottom: 16px;
  font-size: 1.15rem;
}

.feature-item p {
  color: var(--muted);
  line-height: 1.75;
}

.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px;
}

.register-panel {
  width: min(600px, 100%);
  background: rgba(10, 18, 34, 0.96);
  border: 1px solid rgba(96, 165, 250, 0.18);
  border-radius: 32px;
  padding: 36px;
}

.register-top {
  display: grid;
  gap: 18px;
  margin-bottom: 26px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text);
  width: fit-content;
}

.register-top h2 {
  font-size: clamp(2rem, 3vw, 2.4rem);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.form-grid input,
.login-btn {
  width: 100%;
}

.input-field {
  padding: 16px 18px;
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text);
}

.input-field::placeholder {
  color: #94a3b8;
}

.login-btn {
  grid-column: 1 / -1;
  padding: 18px 20px;
  border-radius: 18px;
  border: none;
  background: linear-gradient(135deg, var(--accent-strong), var(--accent));
  color: white;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 980px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .features {
    grid-template-columns: 1fr;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .navbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    padding: 32px 20px 0;
  }

  .hero {
    padding-top: 48px;
  }

  .hero-copy h2 {
    font-size: 2.4rem;
  }
}
`
};

for (const [filePath, fileContent] of Object.entries(replacements)) {
  fs.writeFileSync(path.resolve(filePath), fileContent, "utf8");
  console.log(`wrote ${filePath}`);
}
