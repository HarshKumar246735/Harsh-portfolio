import "./App.css";

import { useEffect, useState } from "react";
function App() {
  const [menuOpen, setMenuOpen] = useState(false);

const closeMenu = () => {
  setMenuOpen(false);
};
  useEffect(() => {
  const revealElements = document.querySelectorAll(
    ".section-heading, .skill-card, .project-card, .timeline-item, .focus-card, .contact-inner"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });


  /* ================= NAVBAR ================= */

  const navbar = document.querySelector(".navbar");

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar?.classList.add("navbar-scrolled");
    } else {
      navbar?.classList.remove("navbar-scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();


  /* ================= ACTIVE SECTION ================= */

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar nav a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.remove("active");

            if (
              link.getAttribute("href") ===
              `#${entry.target.id}`
            ) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    {
      threshold: 0.35,
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });


  /* ================= MOUSE PARALLAX ================= */

  const hero = document.querySelector(".hero");

  const handleMouseMove = (event) => {
    if (!hero) return;

    const x =
      (event.clientX / window.innerWidth - 0.5) * 2;

    const y =
      (event.clientY / window.innerHeight - 0.5) * 2;

    const orbs = document.querySelectorAll(".floating-orb");

    orbs.forEach((orb, index) => {
      const strength = (index + 1) * 5;

      orb.style.transform = `
        translate(
          ${x * strength}px,
          ${y * strength}px
        )
      `;
    });
  };

  window.addEventListener("mousemove", handleMouseMove);


  /* ================= CLEANUP ================= */

  return () => {
    revealObserver.disconnect();
    sectionObserver.disconnect();

    window.removeEventListener(
      "scroll",
      handleScroll
    );

    window.removeEventListener(
      "mousemove",
      handleMouseMove
    );
  };
}, []);
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
       <header className="navbar">

        <a href="#home" className="brand" onClick={closeMenu}>
          <div className="brand-logo">HK</div>

          <div className="brand-name">
            <strong>HARSH</strong> KUMAR
          </div>
        </a>


        {/* DESKTOP NAV */}
        <nav className="desktop-nav">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Journey</a>
          <a href="#contact">Contact</a>
        </nav>


        {/* DESKTOP RESUME */}
        <a
          href="/resume.pdf"
          download
          className="resume-btn desktop-resume"
        >
          Download Resume
          <span>↓</span>
        </a>


        {/* MOBILE MENU BUTTON */}
        <button
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </header>


      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>

        <a href="#home" onClick={closeMenu}>
          <span>01</span>
          Home
        </a>

        <a href="#about" onClick={closeMenu}>
          <span>02</span>
          About
        </a>

        <a href="#skills" onClick={closeMenu}>
          <span>03</span>
          Skills
        </a>

        <a href="#projects" onClick={closeMenu}>
          <span>04</span>
          Projects
        </a>

        <a href="#experience" onClick={closeMenu}>
          <span>05</span>
          Journey
        </a>

        <a href="#contact" onClick={closeMenu}>
          <span>06</span>
          Contact
        </a>

        <a
          href="/resume.pdf"
          download
          className="mobile-resume"
          onClick={closeMenu}
        >
          Download Resume ↗
        </a>

      </div>



      {/* ================= HERO ================= */}
      <section id="home" className="hero">

        {/* Decorative 3D elements */}
        <div className="dot-grid"></div>
        <div className="floating-orb orb-one"></div>
        <div className="floating-orb orb-two"></div>
        <div className="floating-orb orb-three"></div>

        <div className="hero-content">

          <div className="hello">
            <span>👋</span> Hi, I'm
          </div>

          <h1>
            Harsh
            <span>Kumar</span>
          </h1>

          <div className="roles">
            <strong>React Developer</strong>
            <i></i>
            <span>Full Stack Developer</span>
          </div>

          <p className="hero-description">
            I build modern, responsive and user-friendly web applications
            using React, JavaScript, Node.js and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
              <span>↗</span>
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
              <span>□</span>
            </a>
          </div>

          <div className="socials">
            <a href="https://github.com/HarshKumar246735" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="https://www.linkedin.com/in/h%C3%A0rsh-singh-b70bb1377/" target="_blank" rel="noreferrer">
              in
            </a>

            <a href="mailto:hkharsh246735@gmail.com">
              ✉
            </a>
          </div>

        </div>


        {/* ================= PHOTO ================= */}
        <div className="hero-photo">

          <div className="photo-glow"></div>

          <img
            src="/profile.png"
            alt="Harsh Kumar"
          />

          <div className="tech-card card-one">
            <span>⚛</span>
            React
          </div>

          <div className="tech-card card-two">
            <span>JS</span>
            JavaScript
          </div>

          <div className="tech-card card-three">
            <span>⌘</span>
            Full Stack
          </div>

        </div>

        <div className="scroll">
          <div className="mouse"></div>
          <span>SCROLL DOWN</span>
        </div>

      </section>


      {/* =====================================================
{/* =====================================================
    ABOUT SECTION
===================================================== */}

<section id="about" className="about-new">

  {/* Background */}
  <div className="about-new-bg">
    <div className="about-new-grid"></div>
    <div className="about-new-glow"></div>
  </div>


  {/* Header */}
  <div className="about-new-header">

    <div className="about-new-label">
      <span>01</span>
      ABOUT
    </div>

    <h2>
      THE PERSON
      <br />
      <span>BEHIND THE CODE.</span>
    </h2>

    <div className="about-header-line"></div>

  </div>


  {/* Main Content */}
  <div className="about-new-content">


    {/* LEFT */}
    <div className="about-new-left">

      <div className="about-big-text">
        DEVELOPER
      </div>

      <div className="about-vertical-text">
        SOFTWARE • TECHNOLOGY • CREATIVITY
      </div>

      <div className="about-number-large">
        01
      </div>

    </div>


    {/* CENTER VISUAL */}
    <div className="about-new-visual">

      <div className="visual-ring ring-one"></div>
      <div className="visual-ring ring-two"></div>
      <div className="visual-ring ring-three"></div>


      <div className="visual-orbit orbit-one">
        <span></span>
      </div>

      <div className="visual-orbit orbit-two">
        <span></span>
      </div>


      <div className="developer-circle">

        <div className="developer-circle-inner">

          <span className="developer-initials">
            HK
          </span>

          <div className="developer-line"></div>

          <span className="developer-role">
            SOFTWARE
            <br />
            DEVELOPER
          </span>

        </div>

      </div>


      {/* Floating labels */}

      <div className="about-float float-react">
        REACT.JS
      </div>

      <div className="about-float float-python">
        PYTHON
      </div>

      <div className="about-float float-js">
        JAVASCRIPT
      </div>

      <div className="about-float float-full">
        FULL STACK
      </div>

    </div>


    {/* RIGHT */}
    <div className="about-new-right">

      <div className="about-intro-label">
        HELLO, I'M HARSH
      </div>

      <h3>
        I build digital
        <span> experiences</span>
        that combine logic,
        design and technology.
      </h3>

      <p>
        I am a software developer passionate about creating
        modern and responsive web applications. I enjoy
        transforming ideas into real-world products using
        clean code and modern technologies.
      </p>

      <p>
        My current focus is React development, JavaScript,
        Python, backend technologies and problem solving.
        I am continuously learning and building projects
        to become a stronger full stack developer.
      </p>


      {/* Availability */}

      <div className="about-availability">

        <span className="availability-dot"></span>

        <div>
          <strong>AVAILABLE FOR OPPORTUNITIES</strong>
          <small>Open to software development roles</small>
        </div>

        <span className="availability-arrow">
          ↗
        </span>

      </div>

    </div>

  </div>


  {/* Stats */}
  {/* =====================================================
    EDUCATION & CAREER JOURNEY
===================================================== */}

<div className="about-new-stats">

  {/* BSC */}

  <div className="about-stat">

    <span>EDUCATION • 01</span>

    <strong>
      B.Sc.
    </strong>

    <small>
      Mathematics
      <br />
      MJPR University
    </small>

  </div>


  {/* MCA */}

  <div className="about-stat">

    <span>EDUCATION • 02</span>

    <strong>
      MCA • 2026
    </strong>

    <small>
      Completed
      <br />
      Graphic Era Hill University
    </small>

  </div>


  {/* CURRENT */}

  <div className="about-stat">

    <span>CURRENT FOCUS</span>

    <strong>
      SOFTWARE
    </strong>

    <small>
      Software Developer
      <br />
      Building modern applications
    </small>

  </div>


  {/* GOAL */}

  <div className="about-stat">

    <span>FUTURE GOAL</span>

    <strong>
      FULL STACK
    </strong>

    <small>
      Full Stack Developer
      <br />
      MERN & scalable applications
    </small>

  </div>

</div>

  {/* Journey */}
 {/* =====================================================
    MY JOURNEY
===================================================== */}

<div className="about-journey">

  <div className="journey-heading">

    <span>MY JOURNEY</span>

    <p>
      From mathematics to software development.
    </p>

  </div>


  <div className="journey-line"></div>


  <div className="journey-items">

    {/* 01 */}

    <div className="journey-item">

      <div className="journey-dot"></div>

      <span>2023</span>

      <h4>
        B.Sc. Mathematics
      </h4>

      <p>
        Completed my Bachelor's degree in Mathematics
        from MJPR University.
      </p>

    </div>


    {/* 02 */}

    <div className="journey-item active">

      <div className="journey-dot"></div>

      <span>2026</span>

      <h4>
        MCA Completed
      </h4>

      <p>
        Completed my Master of Computer Applications
        from Graphic Era Hill University.
      </p>

    </div>


    {/* 03 */}

    <div className="journey-item">

      <div className="journey-dot"></div>

      <span>NOW</span>

      <h4>
        Software Developer
      </h4>

      <p>
        Starting my professional journey as a
        Software Developer and building real-world
        applications.
      </p>

    </div>


    {/* 04 */}

    <div className="journey-item future">

      <div className="journey-dot"></div>

      <span>GOAL</span>

      <h4>
        Full Stack Developer
      </h4>

      <p>
        My long-term goal is to become a strong
        Full Stack Developer and build scalable
        end-to-end applications.
      </p>

    </div>

  </div>

</div>
  {/* Bottom */}
  <div className="about-bottom-line">

    <span>
      01 / ABOUT
    </span>

    <div></div>

    <span>
      ALWAYS LEARNING • ALWAYS BUILDING
    </span>

  </div>

</section>

      {/* ================= SKILLS ================= */}
      {/* ================= SKILLS ================= */}
{/* =====================================================
    LIVE SKILLS SYSTEM
===================================================== */}

<section id="skills" className="skills-section">

  {/* BACKGROUND */}

  <div className="skills-space">

    <div className="space-grid"></div>

    <div className="space-glow glow-one"></div>
    <div className="space-glow glow-two"></div>

    <span className="space-particle p1"></span>
    <span className="space-particle p2"></span>
    <span className="space-particle p3"></span>
    <span className="space-particle p4"></span>
    <span className="space-particle p5"></span>
    <span className="space-particle p6"></span>

  </div>


  {/* HEADER */}

  <div className="skills-heading">

    <div className="heading-number">
      02
    </div>

    <h2>
      MY SKILLS
    </h2>

    <div className="heading-line"></div>

    <p>
      My technical skills, development technologies and
      computer science fundamentals.
    </p>

    {/* LIVE STATUS */}

    <div className="system-status">

      <span className="status-dot"></span>

      <span>
        SYSTEM ONLINE
      </span>

      <small>
        LIVE
      </small>

    </div>

  </div>


  {/* MAIN SYSTEM */}

  <div className="skills-layout">


    {/* =================================================
        LEFT
    ================================================= */}

    <div className="skills-sidebar">

      <div className="panel-title">

        <span className="panel-dots">
          •••
        </span>

        SKILL CATEGORIES

      </div>


      <div className="category-list">

        <button className="category-item active">

          <span className="category-icon">
            {"</>"}
          </span>

          <span className="category-info">

            <small>
              01
            </small>

            <strong>
              Programming
            </strong>

          </span>

          <span className="category-arrow">
            →
          </span>

        </button>


        <button className="category-item">

          <span className="category-icon">
            ⚛
          </span>

          <span className="category-info">

            <small>
              02
            </small>

            <strong>
              Frontend
            </strong>

          </span>

          <span className="category-arrow">
            →
          </span>

        </button>


        <button className="category-item">

          <span className="category-icon">
            API
          </span>

          <span className="category-info">

            <small>
              03
            </small>

            <strong>
              Backend
            </strong>

          </span>

          <span className="category-arrow">
            →
          </span>

        </button>


        <button className="category-item">

          <span className="category-icon">
            01
          </span>

          <span className="category-info">

            <small>
              04
            </small>

            <strong>
              Core CS
            </strong>

          </span>

          <span className="category-arrow">
            →
          </span>

        </button>


        <button className="category-item">

          <span className="category-icon">
            DB
          </span>

          <span className="category-info">

            <small>
              05
            </small>

            <strong>
              Databases
            </strong>

          </span>

          <span className="category-arrow">
            →
          </span>

        </button>


        <button className="category-item">

          <span className="category-icon">
            {">_"}
          </span>

          <span className="category-info">

            <small>
              06
            </small>

            <strong>
              Tools & IDEs
            </strong>

          </span>

          <span className="category-arrow">
            →
          </span>

        </button>

      </div>


      {/* SYSTEM LOG */}

      <div className="system-log">

        <div className="log-title">
          LIVE SYSTEM LOG
        </div>

        <div className="log-line">
          <span>✓</span>
          Initializing developer core...
        </div>

        <div className="log-line">
          <span>✓</span>
          Loading skill modules...
        </div>

        <div className="log-line">
          <span>✓</span>
          Connecting technologies...
        </div>

        <div className="log-line active-log">
          <span>●</span>
          System running...
        </div>

      </div>

    </div>


    {/* =================================================
        CENTER
    ================================================= */}

    <div className="developer-core-area">


      {/* CONNECTIONS */}

      <div className="connection connection-top-left">
        <span className="data-packet"></span>
      </div>

      <div className="connection connection-top-right">
        <span className="data-packet"></span>
      </div>

      <div className="connection connection-left">
        <span className="data-packet"></span>
      </div>

      <div className="connection connection-right">
        <span className="data-packet"></span>
      </div>

      <div className="connection connection-bottom-left">
        <span className="data-packet"></span>
      </div>

      <div className="connection connection-bottom-right">
        <span className="data-packet"></span>
      </div>


      {/* ORBITS */}

      <div className="core-orbit orbit-large"></div>

      <div className="core-orbit orbit-small"></div>


      {/* =================================================
          PROGRAMMING
      ================================================= */}

      <div className="skill-node node-programming">

        <div className="node-title">
          PROGRAMMING
        </div>

        <div className="node-circle">

          <span>
            🐍
          </span>

        </div>

        <p>
          Python · C · Java
          <br />
          JavaScript · SQL
        </p>

        <div className="node-status">
          ACTIVE
        </div>

      </div>


      {/* FRONTEND */}

      <div className="skill-node node-frontend">

        <div className="node-title">
          FRONTEND
        </div>

        <div className="node-circle">

          <span>
            ⚛
          </span>

        </div>

        <p>
          HTML5 · CSS3
          <br />
          JavaScript · React.js
        </p>

        <div className="node-status">
          ACTIVE
        </div>

      </div>


      {/* BACKEND */}

      <div className="skill-node node-backend">

        <div className="node-title">
          BACKEND
        </div>

        <div className="node-circle">

          <span>
            ⬡
          </span>

        </div>

        <p>
          Node.js · Express.js
          <br />
          REST APIs · JWT
        </p>

        <div className="node-status">
          RUNNING
        </div>

      </div>


      {/* DATABASE */}

      <div className="skill-node node-database">

        <div className="node-title">
          DATABASES
        </div>

        <div className="node-circle">

          <span>
            ◉
          </span>

        </div>

        <p>
          MySQL · PostgreSQL
          <br />
          MongoDB
        </p>

        <div className="node-status">
          CONNECTED
        </div>

      </div>


      {/* CORE */}

      <div className="skill-node node-core">

        <div className="node-title">
          CORE CS
        </div>

        <div className="node-circle purple-node">

          <span>
            🧠
          </span>

        </div>

        <p>
          DSA · OOP · DBMS
          <br />
          Operating Systems
        </p>

        <div className="node-status">
          READY
        </div>

      </div>


      {/* TOOLS */}

      <div className="skill-node node-tools">

        <div className="node-title">
          TOOLS & IDEs
        </div>

        <div className="node-circle orange-node">

          <span>
            ⌘
          </span>

        </div>

        <p>
          VS Code · Git · GitHub
          <br />
          Postman
        </p>

        <div className="node-status">
          ACTIVE
        </div>

      </div>


      {/* =================================================
          DEVELOPER CORE
      ================================================= */}

      <div className="developer-core">

        <div className="core-pulse"></div>

        <div className="core-scanner"></div>

        <div className="core-icon">
          {"</>"}
        </div>

        <h3>
          DEVELOPER
          <br />
          CORE
        </h3>

        <p>
          BUILDING IDEAS
          <br />
          SOLVING PROBLEMS
        </p>

        <div className="core-live">
          ● PROCESSING
        </div>

      </div>


      {/* PLATFORM */}

      <div className="core-platform">

        <span></span>
        <span></span>
        <span></span>

      </div>


      {/* LIVE ACTIVITY */}

      <div className="live-activity">

        <span className="activity-dot"></span>

        <span>
          LIVE ACTIVITY
        </span>

        <span className="activity-line"></span>

        <strong>
          6 MODULES ACTIVE
        </strong>

      </div>


      {/* LEARNING BAR */}

      <div className="learning-bar">

        <span>
          ‹
        </span>

        ALWAYS LEARNING • ALWAYS BUILDING

        <span>
          ›
        </span>

      </div>

    </div>


    {/* =================================================
        RIGHT PANEL
    ================================================= */}

    <div className="skill-detail">

      <div className="detail-header">

        <span>
          01. PROGRAMMING
        </span>

        <strong>
          {"</>"}
        </strong>

      </div>


      {/* VISUAL */}

      <div className="detail-visual">

        <div className="visual-laptop">

          <div className="laptop-screen">

            <div className="terminal-header">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="terminal-code">

              <div>
                <b>const</b> developer =
              </div>

              <div>
                <b>new</b> Developer();
              </div>

              <div>
                developer.build();
              </div>

              <div>
                developer.learn();
              </div>

              <div>
                developer.create();
              </div>

              <div className="terminal-cursor">
                █
              </div>

            </div>

          </div>

          <div className="laptop-base"></div>

        </div>


        <span className="visual-tech tech-one">
          C
        </span>

        <span className="visual-tech tech-two">
          JS
        </span>

        <span className="visual-tech tech-three">
          PY
        </span>

        <span className="visual-tech tech-four">
          SQL
        </span>

      </div>


      {/* TECHNOLOGIES */}

      <div className="detail-section">

        <label>
          TECHNOLOGIES
        </label>

        <div className="detail-tags">

          <span>C</span>
          <span>Python</span>
          <span>Java</span>
          <span>JavaScript</span>
          <span>SQL</span>

        </div>

      </div>


      {/* ABOUT */}

      <div className="detail-section">

        <label>
          SYSTEM DESCRIPTION
        </label>

        <p>
          Strong foundation in programming languages,
          problem solving and software development.
          Continuously building, testing and learning
          new technologies.
        </p>

      </div>


      {/* METRICS */}

      <div className="live-metrics">

        <div className="metric">

          <span>
            MODULES
          </span>

          <strong>
            06
          </strong>

        </div>


        <div className="metric">

          <span>
            STATUS
          </span>

          <strong>
            ONLINE
          </strong>

        </div>


        <div className="metric">

          <span>
            LOAD
          </span>

          <strong>
            90%
          </strong>

        </div>

      </div>


      {/* PROFICIENCY */}

      <div className="proficiency">

        <div className="proficiency-head">

          <span>
            SYSTEM LOAD
          </span>

          <strong>
            90%
          </strong>

        </div>

        <div className="proficiency-bar">

          <span
            style={{
              width: "90%"
            }}
          ></span>

        </div>

      </div>

    </div>

  </div>


  {/* =================================================
      TECHNOLOGY STACK
  ================================================= */}

  <div className="technology-stack">

    <h3>
      LIVE TECHNOLOGY STACK
    </h3>

    <div className="stack-list">

      <div className="stack-item">
        <div className="stack-icon">HT</div>
        <span>HTML5</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">CS</div>
        <span>CSS3</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">JS</div>
        <span>JavaScript</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">⚛</div>
        <span>React.js</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">N</div>
        <span>Node.js</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">EX</div>
        <span>Express.js</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">M</div>
        <span>MongoDB</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">SQL</div>
        <span>MySQL</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">G</div>
        <span>Git</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">GH</div>
        <span>GitHub</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">VS</div>
        <span>VS Code</span>
      </div>

      <div className="stack-item">
        <div className="stack-icon">P</div>
        <span>Postman</span>
      </div>

    </div>

  </div>

</section>
{/* =====================================================
    FULL STACK DEVELOPMENT
===================================================== */}

<section id="fullstack" className="section fullstack">

  <div className="section-heading">
    <span>03</span>
    <h2>Full Stack Development</h2>
  </div>

  <div className="fullstack-intro">
    <p>
      I build complete web applications from responsive frontends
      to scalable backends, databases and deployment.
    </p>
  </div>


  <div className="fullstack-grid">

    {/* FRONTEND */}

    <div className="fullstack-card">

      <div className="stack-top">
        <span className="stack-number">01</span>
        <span className="stack-icon">◈</span>
      </div>

      <h3>Frontend Development</h3>

      <p>
        Building responsive, interactive and user-friendly
        interfaces for modern web applications.
      </p>

      <div className="stack-tags">
        <span>HTML5</span>
        <span>CSS3</span>
        <span>JavaScript</span>
        <span>ES6+</span>
        <span>React.js</span>
        <span>Responsive Design</span>
        <span>DOM</span>
        <span>React Hooks</span>
        <span>Context API</span>
      </div>

    </div>


    {/* BACKEND */}

    <div className="fullstack-card">

      <div className="stack-top">
        <span className="stack-number">02</span>
        <span className="stack-icon">⌘</span>
      </div>

      <h3>Backend Development</h3>

      <p>
        Developing secure server-side applications, APIs and
        business logic for full stack applications.
      </p>

      <div className="stack-tags">
        <span>Node.js</span>
        <span>Express.js</span>
        <span>REST APIs</span>
        <span>Middleware</span>
        <span>Authentication</span>
        <span>JWT</span>
        <span>WebSockets</span>
        <span>Error Handling</span>
      </div>

    </div>


    {/* DATABASE */}

    <div className="fullstack-card">

      <div className="stack-top">
        <span className="stack-number">03</span>
        <span className="stack-icon">◇</span>
      </div>

      <h3>Database</h3>

      <p>
        Designing and managing structured and unstructured
        data for reliable and scalable applications.
      </p>

      <div className="stack-tags">
        <span>MongoDB</span>
        <span>MySQL</span>
        <span>PostgreSQL</span>
        <span>SQL</span>
        <span>CRUD</span>
        <span>Database Design</span>
        <span>Relationships</span>
        <span>Queries</span>
      </div>

    </div>


    {/* API & AUTH */}

    <div className="fullstack-card">

      <div className="stack-top">
        <span className="stack-number">04</span>
        <span className="stack-icon">⚡</span>
      </div>

      <h3>API & Authentication</h3>

      <p>
        Connecting frontend and backend systems through APIs
        with secure authentication and authorization.
      </p>

      <div className="stack-tags">
        <span>REST API</span>
        <span>HTTP</span>
        <span>GET</span>
        <span>POST</span>
        <span>PUT</span>
        <span>DELETE</span>
        <span>JWT</span>
        <span>Authorization</span>
        <span>Postman</span>
      </div>

    </div>


    {/* DEVELOPMENT TOOLS */}

    <div className="fullstack-card">

      <div className="stack-top">
        <span className="stack-number">05</span>
        <span className="stack-icon">⚙</span>
      </div>

      <h3>Development Tools</h3>

      <p>
        Tools and workflows used to develop, test, debug and
        maintain modern web applications.
      </p>

      <div className="stack-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
        <span>Postman</span>
        <span>npm</span>
        <span>Chrome DevTools</span>
        <span>REST Client</span>
      </div>

    </div>


    {/* DEPLOYMENT & SECURITY */}

    <div className="fullstack-card">

      <div className="stack-top">
        <span className="stack-number">06</span>
        <span className="stack-icon">↗</span>
      </div>

      <h3>Deployment & Security</h3>

      <p>
        Understanding the fundamentals required to make
        applications production-ready and secure.
      </p>

      <div className="stack-tags">
        <span>Environment Variables</span>
        <span>CORS</span>
        <span>HTTPS</span>
        <span>Input Validation</span>
        <span>Password Hashing</span>
        <span>Deployment</span>
        <span>Hosting</span>
        <span>Basic CI/CD</span>
      </div>

    </div>

  </div>


  {/* FULL STACK FLOW */}

  <div className="stack-flow">

    <div className="flow-item">
      <span>01</span>
      <strong>Frontend</strong>
      <small>React.js</small>
    </div>

    <div className="flow-line"></div>

    <div className="flow-item">
      <span>02</span>
      <strong>Backend</strong>
      <small>Node + Express</small>
    </div>

    <div className="flow-line"></div>

    <div className="flow-item">
      <span>03</span>
      <strong>Database</strong>
      <small>MongoDB / SQL</small>
    </div>

    <div className="flow-line"></div>

    <div className="flow-item">
      <span>04</span>
      <strong>Deployment</strong>
      <small>Production</small>
    </div>

  </div>

</section>

      {/* ================= PROJECTS ================= */}
      {/* ================= PROJECTS ================= */}
{/* =====================================================
    FEATURED PROJECTS
===================================================== */}
<section id="projects" className="section projects">

  <div className="section-heading">
    <span>05</span>
    <h2>Featured Projects</h2>
  </div>

  <div className="projects-intro">
    <p>
      A selection of projects where I have applied my
      frontend, full stack and problem-solving skills.
    </p>
  </div>


  <div className="projects-grid">


    {/* PROJECT 1 */}

    <article className="project-card">

      <div className="project-image">
        <img
          src="/project-weather.png"
          alt="Weather Application"
        />

        <span className="project-number">01</span>
      </div>

      <div className="project-content">

        <span className="project-type">
          FULL STACK
        </span>

        <h3>Weather Application</h3>

        <p>
          A responsive weather application that allows users
          to search cities, view current weather information
          and access location-based weather data.
        </p>

        <div className="project-tech">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>Open-Meteo API</span>
        </div>

        <div className="project-links">

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

        </div>

      </div>

    </article>


    {/* PROJECT 2 */}

    <article className="project-card">

      <div className="project-image">
        <img
          src="/project-interview.png"
          alt="AI Interview System"
        />

        <span className="project-number">02</span>
      </div>

      <div className="project-content">

        <span className="project-type">
          AI / FULL STACK
        </span>

        <h3>AI Interview System</h3>

        <p>
          An interactive interview platform designed to
          simulate technical interviews with resume analysis,
          question generation, voice interaction and camera
          support.
        </p>

        <div className="project-tech">
          <span>React.js</span>
          <span>Node.js</span>
          <span>WebSockets</span>
          <span>Python</span>
        </div>

        <div className="project-links">

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

        </div>

      </div>

    </article>


    {/* PROJECT 3 */}

    <article className="project-card">

      <div className="project-image">
        <img
          src="/project-ecommerce.png"
          alt="E-commerce Website"
        />

        <span className="project-number">03</span>
      </div>

      <div className="project-content">

        <span className="project-type">
          MERN STACK
        </span>

        <h3>ShopEase</h3>

        <p>
          A modern e-commerce web application with product
          browsing, search, filtering, cart functionality
          and a responsive user interface.
        </p>

        <div className="project-tech">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
        </div>

        <div className="project-links">

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

        </div>

      </div>

    </article>


    {/* PROJECT 4 */}

    <article className="project-card">

      <div className="project-image">
        <img
          src="/project-task-manager.png"
          alt="Task Manager"
        />

        <span className="project-number">04</span>
      </div>

      <div className="project-content">

        <span className="project-type">
          FULL STACK
        </span>

        <h3>Task Manager</h3>

        <p>
          A task management application focused on organizing
          tasks with a clean interface and real-time
          communication features.
        </p>

        <div className="project-tech">
          <span>React.js</span>
          <span>Node.js</span>
          <span>PostgreSQL</span>
          <span>WebSockets</span>
        </div>

        <div className="project-links">

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>

          <a
            href="https://github.com/HarshKumar246735"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

        </div>

      </div>

    </article>


  </div>

</section>
      {/* ================= EXPERIENCE ================= */}
      {/* ================= EXPERIENCE ================= */}
<section id="experience" className="section experience-section">

  <div className="section-heading">
    <span>04</span>
    <h2>Journey</h2>
  </div>

  <div className="journey-grid">

    {/* EDUCATION */}
    <div className="journey-column">

      <div className="journey-label">
        <span>EDUCATION</span>
      </div>

      <div className="timeline">

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-card">

            <span className="timeline-year">2026</span>

            <h3>Master of Computer Applications</h3>

            <h4>MCA</h4>

            <p>
              Completed my Master of Computer Applications with
              a focus on software development, programming and
              modern computing technologies.
            </p>

          </div>
        </div>


        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-card">

            <span className="timeline-year">2023</span>

            <h3>Bachelor of Science</h3>

            <h4>Mathematics</h4>

            <p>
              Completed my bachelor's degree in Mathematics,
              developing strong analytical and problem-solving
              skills.
            </p>

          </div>
        </div>

      </div>

    </div>


    {/* DEVELOPMENT */}
    <div className="journey-column">

      <div className="journey-label">
        <span>DEVELOPMENT</span>
      </div>

      <div className="focus-card">

        <div className="focus-icon">
          &lt;/&gt;
        </div>

        <span className="focus-status">
          CURRENT FOCUS
        </span>

        <h3>
          React & Full Stack
          <span> Development</span>
        </h3>

        <p>
          Focused on creating scalable and modern web
          applications using React, JavaScript, Node.js,
          Express.js and MongoDB.
        </p>

        <div className="focus-tags">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>JavaScript</span>
        </div>

      </div>

    </div>

  </div>

</section>

      {/* ================= FOOTER ================= */}
    {/* =====================================================
    CONTACT
===================================================== */}

<section id="contact" className="contact-section">

  <div className="contact-orb contact-orb-one"></div>
  <div className="contact-orb contact-orb-two"></div>

  <div className="contact-inner">

    <div className="contact-number">
      07
    </div>

    <span className="contact-label">
      LET'S CONNECT
    </span>

    <h2>
      Let's build something
      <span> great together.</span>
    </h2>

    <p>
      I'm open to software development opportunities,
      collaborations and interesting projects.
    </p>


    


    {/* SOCIAL LINKS */}

    <div className="contact-socials">

      {/* GitHub */}

      <a
        href="https://github.com/HarshKumar246735"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
        <span>↗</span>
      </a>


      {/* LinkedIn */}

      <a
        href="https://www.linkedin.com/in/h%C3%A0rsh-singh-b70bb1377/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
        <span>↗</span>
      </a>


      {/* Email */}

      <a
        href="mailto:hkharsh246735@gmail.com"
      >
        Email
        <span>↗</span>
      </a>


      {/* Phone */}

      <a
        href="tel:+916396196495"
      >
        Call Me
        <span>↗</span>
      </a>

    </div>

  </div>

</section>


{/* =====================================================
    FOOTER
===================================================== */}

<footer className="footer">

  <div className="footer-brand">

    <div className="footer-logo">
      HK
    </div>

    <div className="footer-brand-text">

      <strong>
        HARSH KUMAR
      </strong>

      <span>
        React · Full Stack Developer
      </span>

    </div>

  </div>


  <div className="footer-center">
    © 2026 Harsh Kumar. All rights reserved.
  </div>


  <a
    href="#home"
    className="back-top"
  >
    Back to top ↑
  </a>

</footer>

    </div>
  );
}

export default App;