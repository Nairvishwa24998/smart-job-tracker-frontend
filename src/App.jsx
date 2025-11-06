import React from "react";
import { SiGmail, SiZoho } from "react-icons/si";
import { AiFillYahoo } from "react-icons/ai";
import { PiMicrosoftOutlookLogoFill } from "react-icons/pi";
import logo from "./logo.png";

export default function App() {
  return (
    <div className="page">
      <Nav />

      <main className="hero">
        <div className="hero-copy">
          <h1>Smart Job Tracker</h1>
          <p className="lead">
            Keep every application, deadline, and contact in one beautiful dashboard.
            Connect your accounts and stay on top of your job hunt.
          </p>

          <div className="cta-row">
            
            <button className="btn primary" onClick={() => (window.location.href = "/oauth2/authorization/google-gmail")}>
              

              <span style={{marginRight: 8, display: "inline-flex", verticalAlign: "middle"}}>
                <SiGmail size={22} />
              </span>
              Continue Gmail
            </button>
            <button className="btn primary" onClick={() => alert("Connect to Outlook")}>
              <span style={{marginRight: 8, display: "inline-flex", verticalAlign: "middle"}}>
      <PiMicrosoftOutlookLogoFill size={22} />
    </span>
              Continue Outlook
            </button>
            <button className="btn primary" onClick={() => alert("Connect to Zoho Mail")}>
              <span style={{marginRight: 8, display: "inline-flex", verticalAlign: "middle"}}>
      <SiZoho size={22} />
    </span>
              Continue Zoho Mail
            </button>
            <button className="btn primary" onClick={() => alert("Connect with Yahoo Mail")}>
               <span style={{marginRight: 8, display: "inline-flex", verticalAlign: "middle"}}>
      <AiFillYahoo size={22} />
    </span>
              Continue Yahoo Mail
            </button>
          </div>

          <p className="muted"> No passwords stored on our side. You’ll be redirected to your provider. Get started in under a minute!</p>
        </div>

        <div className="hero-card">
          <div className="card-head">
            <span className="dot dot-green" />
            <span className="dot dot-yellow" />
            <span className="dot dot-red" />
          </div>

          <div className="kanban">
            <Column title="Applied" items={["Goldman Sachs", "Stripe", "Monzo"]} />
            <Column title="Rejected" items={["Datadog", "Revolut"]} />
            <Column title="Interview" items={["Bloomberg"]} />
            <Column title="OA" items={["Google", "Amazon"]} />
            <Column title="Offer" items={["—"]} />
          </div>
        </div>
      </main>

      <section className="features">
        <Feature
          icon="📌"
          title="Track applications"
          text="Company, role, status, notes—organized in columns. Drag & drop (future)."
        />
        <Feature
          icon="⏰"
          title="Deadlines & reminders"
          text="Auto-snooze for follow-ups and tasks (later integrate with your backend)."
        />
        <Feature
          icon="📥"
          title="Gmail insights"
          text="Surface recruiter emails & interview invites in one place."
        />
      </section>

      <section className="panel">
        <h3>Ready to get started?</h3>
        <p className="muted">Sign in and start tracking in under a minute.</p>
        <div className="cta-row center">
          <button className="btn primary" onClick={() => alert("Login with Keycloak")}>
            Continue with Keycloak
          </button>
          <button className="btn ghost" onClick={() => alert("Connect Gmail")}>
            Connect Gmail
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="nav">
      <div className="brand">
        <div className="logo">
          <img src={logo} alt="Smart Job Tracker Logo" style={{ width: 36, height: 36, borderRadius: 10 }} />
        </div>
        <span>Smart Job Tracker</span>
      </div>

      <nav className="nav-links">
        <a href="#" onClick={(e) => e.preventDefault()}>Features</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Docs</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Support</a>
        <button className="btn tiny" onClick={() => alert("Login")}>Login</button>
      </nav>
    </header>
  );
}

function Column({ title, items }) {
  return (
    <div className="col">
      <div className="col-head">{title}</div>
      <ul>
        {items.map((x, i) => (
          <li key={i} className="ticket">
            <div className="ticket-top">
              <span className="pill">💬</span>
              <span className="pill">⬆</span>
            </div>
            <div className="ticket-title">{x}</div>
            <div className="ticket-meta">Role • Location • Link</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="feature">
      <div className="feature-icon">{icon}</div>
      <div>
        <h4>{title}</h4>
        <p className="muted">{text}</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Smart Job Tracker</span>
      <div className="footer-links">
        <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Terms</a>
        <a href="#" onClick={(e) => e.preventDefault()}>GitHub</a>
      </div>
    </footer>
  );
}
