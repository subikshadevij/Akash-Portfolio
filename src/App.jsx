
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = ["about", "experience", "skills", "projects", "contact"];

  const skills = [
    "JCL",
    "SAS",
    "PROC SQL",
    "SQL",
    "MySQL",
    "Power BI",
    "DAX",
    "Advanced Excel",
    "Data Validation",
    "ETL",
    "Data Cleaning",
    "Batch Processing",
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <nav className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={() => {
            setMenuOpen(false);
            setActiveSection("home");
          }}
        >
          AK<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={activeSection === item ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle colour theme"
            title="Toggle theme"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="availability">
                <span className="availability-dot"></span>
                ASSOCIATE ANALYST · DATA & MAINFRAME
              </div>

              <h1 className="hero-title">
                Turning
                <br />
                <span className="outline-text">data</span> into
                <br />
                <span className="accent-text">direction.</span>
              </h1>

              <p className="hero-text">
                I'm <strong>Akash L.</strong>, an Associate Analyst
                working with data, mainframe processing and reporting.
                I use SQL, SAS, JCL and Power BI to support data
                operations and quality validation.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="primary-btn">
                  Explore my work <span>↗</span>
                </a>

                <a href="#contact" className="text-link">
                  Let's connect <span>→</span>
                </a>
              </div>

              <div className="hero-location">
                <span className="location-line"></span>
                <span>CHENNAI, INDIA</span>
                <span className="location-separator">·</span>
                <span>DATA · ANALYSIS · TECHNOLOGY</span>
              </div>
            </div>

            <div className="hero-visual" aria-label="Data-inspired illustration">
              <div className="visual-glow"></div>
              <div className="visual-orbit orbit-one"></div>
              <div className="visual-orbit orbit-two"></div>
              <div className="visual-orbit orbit-three"></div>

              <div className="visual-core">
                <span className="core-label">DATA</span>
                <span className="core-symbol">↗</span>
                <span className="core-caption">IN MOTION</span>
              </div>

              <span className="floating-chip chip-one">SQL</span>
              <span className="floating-chip chip-two">SAS</span>
              <span className="floating-chip chip-three">JCL</span>
              <span className="floating-chip chip-four">BI</span>

              <div className="visual-note">
                <span className="note-dot"></span>
                ANALYSE · VALIDATE · DELIVER
              </div>
            </div>
          </div>

          <a href="#about" className="scroll-cue">
            SCROLL TO EXPLORE <span>↓</span>
          </a>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <span className="heading-line"></span>
          </div>

          <div className="about-layout reveal">
            <h2 className="about-heading">
              Working with data.
              <br />
              <span>Learning through doing.</span>
            </h2>

            <div className="about-copy">
              <p>
                I am an Associate Analyst with experience in
                mainframe batch processing, SAS, SQL and reporting.
                My work involves data extraction, cleaning,
                validation and operational reporting.
              </p>

              <p>
                I enjoy understanding how data moves through
                systems, identifying issues and helping maintain
                reliable data for business processes.
              </p>

              <a
                href="/Resume/akash%20alight%20resume%20v2.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                View my resume <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow">WHERE I'VE WORKED</p>
            <span className="heading-line"></span>
          </div>

          <h2 className="section-title reveal">
            Professional <span>journey.</span>
          </h2>

          <div className="timeline reveal">
            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="timeline-content">
              <div className="timeline-top">
                <div>
                  <p className="timeline-company">ALIGHT SOLUTIONS</p>
                  <h3>Associate Analyst</h3>
                </div>

                <span className="timeline-date">
                  MAR 2026 — PRESENT
                </span>
              </div>

              <p className="timeline-description">
                Working with JCL batch processing, SAS and SQL
                analysis, data validation, production support and
                recurring operational reports.
              </p>

              <div className="timeline-tags">
                <span>Mainframe</span>
                <span>SAS</span>
                <span>SQL</span>
                <span>Data Processing</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow">MY TOOLKIT</p>
            <span className="heading-line"></span>
          </div>

          <div className="skills-layout reveal">
            <div className="skills-intro-block">
              <h2 className="section-title">
                Tools of the <span>trade.</span>
              </h2>

              <p className="skills-intro">
                Technologies and tools I work with across data
                processing, analysis, reporting and validation.
              </p>
            </div>

            <div className="skills-cloud">
              {skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-heading reveal">
            <p className="eyebrow">SELECTED WORK</p>
            <span className="heading-line"></span>
          </div>

          <h2 className="section-title reveal">
            Ideas into <span>insights.</span>
          </h2>

          <div className="project-showcase reveal">
            <div className="project-preview">
              <div className="preview-topbar">
                <span>ADVENTURE WORKS</span>
                <span className="preview-dots">● ● ●</span>
              </div>

              <div className="preview-content">
                <div className="preview-heading">
                  <span>Sales Overview</span>
                  <span className="preview-period">ANALYTICS</span>
                </div>

                <div className="preview-metrics">
                  <div className="preview-metric">
                    <span>Revenue</span>
                    <i></i>
                  </div>
                  <div className="preview-metric">
                    <span>Orders</span>
                    <i></i>
                  </div>
                  <div className="preview-metric">
                    <span>Products</span>
                    <i></i>
                  </div>
                </div>

                <div className="preview-chart">
                  <span className="chart-label">SALES TREND</span>
                  <div className="chart-bars">
                    {[42, 65, 48, 82, 57, 92, 70, 100, 76].map(
                      (height, index) => (
                        <span
                          key={index}
                          style={{ "--bar-height": `${height}%` }}
                        ></span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <span className="preview-caption">
                ILLUSTRATIVE PROJECT PREVIEW
              </span>
            </div>

            <div className="project-info">
              <p className="project-category">POWER BI · DATA ANALYTICS</p>

              <h3>Adventure Works Cycles</h3>

              <p className="project-subtitle">
                Sales Analytics Dashboard
              </p>

              <p className="project-description">
                A sales analytics project exploring business data
                through SQL queries and an interactive Power BI
                dashboard.
              </p>

              <div className="project-tools">
                <span>SQL</span>
                <span>Power BI</span>
                <span>DAX</span>
                <span>Excel</span>
              </div>

              <a
                href="https://github.com/Akashfencer-25/adventure_works_cycle_sales_pb"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explore on GitHub <span>↗</span>
              </a>
            </div>
          </div>

          <div className="project-secondary reveal">
            <div className="project-secondary-content">
              <p className="project-category">POWER BI · EXCEL</p>
              <h3>Online Course Enrollment</h3>
              <p>Interactive Dashboard</p>
            </div>

            <span className="project-secondary-arrow">↗</span>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="contact-content reveal">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

            <h2>
              Let's start a
              <br />
              <span>conversation.</span>
            </h2>

            <p className="contact-description">
              Interested in connecting or discussing opportunities?
              Feel free to reach out.
            </p>

            <a
              href="mailto:akashfencer2001@gmail.com"
              className="contact-email"
            >
              akashfencer2001@gmail.com <span>↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/akash-fencer/"
              target="_blank"
              rel="noreferrer"
              className="inline-link contact-linkedin"
            >
              Connect on LinkedIn <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="footer-logo">
          AK<span>.</span>
        </a>

        <p>Designed with purpose. © 2026 Akash L.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
