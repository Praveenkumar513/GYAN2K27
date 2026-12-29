import React, { useState } from "react";
import "./App.css";

// CSE-focused event list for GYAN 2K27.
// Event descriptions are introductory; official rules, timings and fees
// can be added after confirmation from the respective event coordinators.
const events = [
  { number: "01", title: "PAPER PRESENTATION", category: "TECHNICAL EVENT", description: "Present research, ideas and technical solutions with clarity and confidence.", icon: "◈", tags: ["Research", "Innovation", "Presentation"] },
  { number: "02", title: "POSTER PRESENTATION", category: "TECHNICAL EVENT", description: "Explain an innovative concept through a well-designed technical poster.", icon: "▧", tags: ["Design", "Ideas", "Communication"] },
  { number: "03", title: "PROJECT EXPO", category: "TECHNICAL EVENT", description: "Showcase projects, prototypes and practical technology-based solutions.", icon: "⌘", tags: ["Projects", "Prototype", "Innovation"] },
  { number: "04", title: "EXPERT TALKS", category: "KNOWLEDGE SESSION", description: "Gain insights into emerging technologies, industry trends and career pathways.", icon: "✦", tags: ["Industry", "Learning", "Technology"] },
  { number: "05", title: "TECHNICAL QUIZ", category: "TECHNICAL EVENT", description: "Challenge your knowledge of computing, science and emerging technologies.", icon: "?", tags: ["Quiz", "Knowledge", "Challenge"] },
  { number: "07", title: "CODE TANTRA", category: "TECHNICAL EVENT", description: "Put your programming logic and coding skills to the test.", icon: "</>", tags: ["Coding", "Logic", "Programming"] },
  { number: "11", title: "SKILL TEST", category: "CHALLENGE EVENT", description: "Demonstrate your abilities through a range of skill-based tasks.", icon: "✓", tags: ["Skills", "Accuracy", "Challenge"] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    phone: "",
  });

  const closeMenu = () => setMenuOpen(false);

  const openRegistration = (event) => {
    setSelectedEvent(event);
    setRegistered(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <div className="app">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-symbol">G</span>
          <span>
            <strong>GYAN</strong>
            <small>2K27 · CSE</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["HOME", "ABOUT", "CSE TOPICS", "EVENTS", "PATRONS", "COORDINATORS", "CONTACT"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a href="#events" className="nav-register" onClick={closeMenu}>
            EXPLORE EVENTS ↗
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="stars stars-one" />
          <div className="stars stars-two" />

          <div className="hero-content">
            <div className="edition-tag">
              <span className="live-dot" />
              A 2-DAY NATIONAL LEVEL TECHNICAL FEST
            </div>

            <p className="hero-overline">JANUARY 7 & 8, 2027 · AVANTHI INSTITUTE OF ENGINEERING & TECHNOLOGY</p>

            <h1>
              GYAN
              <span>2K27</span>
            </h1>

            <div className="hero-divider">
              <span />
              COMPUTER SCIENCE & ENGINEERING
              <span />
            </div>

            <p className="hero-description">
              A two-day celebration of technology, ideas, innovation and talent.
              Join us on January 7th & 8th, 2027 at Avanthi Institute of Engineering & Technology.
            </p>

            <div className="hero-buttons">
              <a href="#events" className="primary-button">
                EXPLORE THE UNIVERSE <span>↗</span>
              </a>
              <a href="#about" className="secondary-button">
                DISCOVER MORE
              </a>
            </div>

            <div className="hero-bottom">
              <span>JAN 07.</span>
              <span>JAN 08.</span>
              <span>GYAN 2K27.</span>
            </div>
          </div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="planet">
            <div className="planet-core" />
          </div>

          <div className="scroll-indicator">
            <span />
            SCROLL TO EXPLORE
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-label">01 / THE VISION</span>
            <h2>
              BEYOND
              <span> TECHNOLOGY.</span>
            </h2>
            <p>One department. Infinite possibilities.</p>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <span className="about-icon">✳</span>
              <h3>WELCOME TO CSE UNIVERSE</h3>
              <p>
                GYAN 2K27 is a two-day National Level Technical Fest hosted by Avanthi Institute of Engineering & Technology (Autonomous), accredited with NAAC A+. The CSE section of this website highlights the department topics and fest events.
              </p>
              <p>
                The fest brings together students to explore emerging technologies, present ideas, demonstrate projects and celebrate innovation.
              </p>
            </div>

            <div className="about-stat">
              <span>∞</span>
              <h3>INFINITE IDEAS</h3>
              <p>Think without limits.</p>
            </div>

            <div className="about-stat">
              <span>01</span>
              <h3>ONE COMMUNITY</h3>
              <p>United by innovation.</p>
            </div>
          </div>
        </section>

        {/* CSE TECHNOLOGY FOCUS */}
        <section className="section topics-section" id="cse-topics">
          <div className="section-heading">
            <span className="section-label">02 / CSE TECHNOLOGY TRACKS</span>
            <h2>EXPLORE THE <span>FUTURE.</span></h2>
            <p>Featured Computer Science & Engineering themes from the fest poster.</p>
          </div>
          <div className="topics-grid">
            {[
              ["01", "Agentic AI and Autonomous AI Agents", "AI systems that can plan and perform tasks autonomously."],
              ["02", "Quantum Cryptography", "Security concepts inspired by quantum computing."],
              ["03", "Serverless Computing", "Modern cloud application development and deployment."],
              ["04", "Federated Learning", "Collaborative machine learning while data remains distributed."],
              ["05", "Vibe Coding and AI-assisted Programming", "Building software with AI-assisted development workflows."],
            ].map(([number, title, description]) => (
              <article className="topic-card" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </section>

        {/* CSE EVENTS ONLY */}
        <section className="section events-section" id="events">
          <div className="section-heading">
            <span className="section-label">03 / CSE DEPARTMENT</span>
            <h2>
              EXPLORE CSE
              <span> EVENTS.</span>
            </h2>
            <p>Discover your passion. Challenge your potential.</p>
          </div>

          <div className="event-category">
            <h3><span /> CSE EVENTS</h3>
            <span className="category-count">01 — 11</span>
          </div>

          <div className="event-grid">
            {events.map((event) => (
              <EventCard
                key={event.number}
                event={event}
                onRegister={openRegistration}
              />
            ))}
          </div>
        </section>

        {/* PATRONS & ORGANISING LEADERSHIP */}
        <section className="section team-section" id="patrons">
          <div className="section-heading">
            <span className="section-label">05 / LEADERSHIP & GUIDANCE</span>
            <h2>THE PEOPLE <span>BEHIND GYAN.</span></h2>
            <p>With the guidance and support of Avanthi Group of Colleges.</p>
          </div>
          <div className="patron-feature">
            <span className="team-number">CHIEF PATRON</span>
            <h3>Sri M. Srinivasa Rao</h3>
            <p>Former State Minister – Andhra Pradesh</p>
            <small>Founder / Chairman, Avanthi Group of Colleges</small>
          </div>
          <div className="team-grid patron-grid">
            <div className="team-card"><span className="team-number">PATRON</span><h3>Dr. M. L. Priyanka</h3><p>General Secretary</p><small>Avanthi Group of Colleges</small></div>
            <div className="team-card"><span className="team-number">PATRON</span><h3>Sri I. Shravan Kumar</h3><p>Managing Director</p><small>Avanthi Group of Colleges</small></div>
            <div className="team-card"><span className="team-number">PATRON</span><h3>Sri M. V. S. Nandish</h3><p>Vice President</p><small>Avanthi Group of Colleges</small></div>
            <div className="team-card"><span className="team-number">CO-PATRON</span><h3>Dr. B. Murali Krishna</h3><p>Principal</p><small>Avanthi Institute of Engineering & Technology</small></div>
            <div className="team-card"><span className="team-number">CO-PATRON</span><h3>Dr. A. Chandra Sekhar</h3><p>Director – HR</p><small>Avanthi Group of Colleges</small></div>
          </div>
          <div className="organiser-strip">
            <div><span>CONVENOR</span><strong>Dr. Srilakshmi Puli (CSMD)</strong></div>
            <div><span>CO-CONVENORS</span><strong>Dr. G. Ramu (Mech) · Dr. A. V. Rao (ECE)</strong></div>
          </div>
        </section>

        {/* STUDENT & FACULTY COORDINATORS */}
        <section className="section coordinators-section" id="coordinators">
          <div className="section-heading">
            <span className="section-label">06 / CSE COORDINATION TEAM</span>
            <h2>MEET THE <span>COORDINATORS.</span></h2>
            <p>Connect with the student and faculty coordinators for GYAN 2K27 CSE events.</p>
          </div>

          <div className="coordinator-groups">
            <div className="coordinator-group">
              <div className="coordinator-group-heading">
                <span>01</span>
                <h3>FACULTY COORDINATORS</h3>
              </div>
              <div className="coordinator-list">
                {/* STUDENT COORDINATOR NAME AND CONTACT HERE */}
                <article className="coordinator-card">
                  <span className="coordinator-role">FACULTY COORDINATOR</span>
                  <h4>Dr BVA Swamy</h4>
                  <p>9441383254</p>
                </article>
              </div>
            </div>

            <div className="coordinator-group">
              <div className="coordinator-group-heading">
                <span>02</span>
                <h3>STUDENT COORDINATORS</h3>
              </div>
              <div className="coordinator-list">
                {/* FACULTY COORDINATOR NAME AND CONTACT HERE */}
                <article className="coordinator-card">
                  <span className="coordinator-role">STUDENT COORDINATOR</span>
                  <h4>S. PRAVEEN KUMAR (IV-YEAR)</h4>
                  <p>6303164094</p>
                  <h4>J AKHIL (I-YEAR)</h4>
                  <p>9640368896</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & VENUE */}
        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <span className="section-label">06 / REACH GYAN 2K27</span>
            <h2>MEET US <span>AT AVANTHI.</span></h2>
            <p>Join us for two days of learning, innovation and celebration.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-card"><span>⌖</span><h3>VENUE</h3><p>Cherukupally (Village), Near Tagarapuvalasa Bridge, Vizianagaram District, Andhra Pradesh.</p></div>
            <div className="contact-card"><span>☎</span><h3>CONTACT</h3><p>+91 9154504040<br />+91 9494586985</p></div>
            <div className="contact-card"><span>◎</span><h3>WEBSITE</h3><p><a href="https://www.aietta.ac.in" target="_blank" rel="noreferrer">www.aietta.ac.in ↗</a></p></div>
          </div>
        </section>

        {/* FEST HIGHLIGHT */}
        <section className="prize-banner">
          <span>🏆</span><div><small>CELEBRATE TALENT · REWARD INNOVATION</small><h2>WIN PRIZES UP TO <strong>₹2,00,000</strong></h2><p>And many more fun events & surprising gifts.</p></div>
        </section>

       {/* CTA */}
<section className="final-cta">
  <span className="section-label">YOUR JOURNEY STARTS HERE</span>
  <h2>READY TO ENTER<br /><span>THE FUTURE?</span></h2>
  <p>Explore. Participate. Make your mark.</p>

  <button
    type="button"
    className="primary-button"
    onClick={() =>
      openRegistration({
        title: "GYAN 2K27 REGISTRATION",
        description:
          "Enter your details to register for GYAN 2K27."
      })
    }
  >
    REGISTER NOW <span>↗</span>
  </button>
</section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-symbol">G</span>
          <span><strong>GYAN 2K27</strong><small>CSE UNIVERSE</small></span>
        </a>
        <p>A 2-DAY NATIONAL LEVEL TECHNICAL FEST · JANUARY 7 & 8, 2027</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <div className="footer-bottom">
          © 2027 GYAN 2K27 · AVANTHI INSTITUTE OF ENGINEERING & TECHNOLOGY
        </div>
      </footer>

      {/* DEMO REGISTRATION MODAL */}
      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="registration-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedEvent(null)}>
              ×
            </button>

            {registered ? (
              <div className="success-message">
                <span>✓</span>
                <h2>THANK YOU!</h2>
                <p>
                  Your form has been submitted in this demo.
                  A live registration system still needs backend integration.
                </p>
                <button className="primary-button" onClick={() => setSelectedEvent(null)}>
                  CLOSE
                </button>
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function EventCard({ event, onRegister }) {
  return (
    <article className="event-card">
      <div className="event-card-top">
        <span className="event-number">{event.number} / 11</span>
        <span className="event-icon">{event.icon}</span>
      </div>

      <span className="event-type">{event.category}</span>
      <h3>{event.title}</h3>
      <p>{event.description}</p>

      <div className="event-tags">
        {event.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>

      <button className="event-link" onClick={() => onRegister(event)}>
        EXPLORE EVENT <span><button class="btn"><a href="https://docs.google.com/forms/d/e/1FAIpQLSfkdbzENq9jgQQXH1NS-jrUksNENhlbEpQhZk6Rk-EtIs8FyA/viewform?usp=publish-editor">Register Here</a></button>
</span>
      </button>
    </article>
  );
}

export default App;
