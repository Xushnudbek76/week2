import { createRoot } from 'react-dom/client';
import PortfolioProjects from './components/PortfolioProjects.jsx';
import PortfolioBrief from './components/PortfolioBrief.jsx';

function PortfolioApp() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Xushnudbek Hamilton, home">XH<span>.</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="mailto:xushnudbek76n@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true"></span> FULL-STACK &amp; AI ENGINEER <span className="eyebrow-divider">/</span> SOUTH KOREA</p>
            <h1 id="hero-title">I build useful software for the <span>web.</span></h1>
            <p className="hero-intro">I’m Xushnudbek Hamilton. I work across frontend, backend, and AI to turn ideas into clear, reliable digital products.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="mailto:xushnudbek76n@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-meta">
              <span>Based in Seongnam, South Korea</span>
              <span className="meta-separator" aria-hidden="true">·</span>
              <a href="https://github.com/Xushnudbek76" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img src="assets/xushnudbek.jpg" alt="Portrait of Xushnudbek Hamilton" width="768" height="911" />
            </div>
            <span className="portrait-note">XUSHNUDBEK HAMILTON <span aria-hidden="true">—</span> ENGINEER</span>
            <span className="portrait-index" aria-hidden="true">01 / 04</span>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A LITTLE ABOUT ME <span className="eyebrow-divider">/</span> 01</p>
              <h2 id="about-title">A bit about my work.</h2>
            </div>
            <div className="about-copy">
              <p>I’m Xushnudbek, a software engineer based in Seongnam, South Korea. I started out in backend development and have since worked across frontend, backend, and AI.</p>
              <p>I’m interested in making software that feels straightforward to use and stays understandable as it grows.</p>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK <span className="eyebrow-divider">/</span> 02</p>
              <h2 id="projects-title">A couple of things I’ve built.</h2>
            </div>
            <p className="section-note">React-powered project cards, filterable by technology.</p>
          </div>
          <PortfolioProjects />
        </section>

        <section className="section approach-section" aria-labelledby="approach-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">APPROACH <span className="eyebrow-divider">/</span> 03</p>
              <h2 id="approach-title">Start with the problem.</h2>
            </div>
            <div className="about-copy">
              <p>I like to understand the problem before choosing a solution. Then I work through the interface, the data, and the details that make a product reliable.</p>
              <p>I try to keep the result easy to use and the code easy to work with.</p>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">BACKGROUND <span className="eyebrow-divider">/</span> 04</p>
              <h2 id="experience-title">Experience that spans the stack.</h2>
            </div>
            <p className="section-note">From backend foundations to full-stack and AI engineering.</p>
          </div>
          <div className="experience-list">
            <article className="experience-row">
              <p className="experience-date">AUG 2024 <span>—</span> SEP 2026</p>
              <div className="experience-role">
                <h3>Full-Stack &amp; AI Engineer</h3>
                <p>Polcode</p>
              </div>
              <p className="experience-summary">Product engineering across frontend, backend, and AI-focused work.</p>
            </article>
            <article className="experience-row">
              <p className="experience-date">MAY 2022 <span>—</span> JUL 2024</p>
              <div className="experience-role">
                <h3>Backend Developer</h3>
                <p>EuroSoft</p>
              </div>
              <p className="experience-summary">Backend development with databases, application architecture, and system tooling.</p>
            </article>
          </div>
        </section>

        <section className="section skills-section" aria-labelledby="skills-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TOOLKIT <span className="eyebrow-divider">/</span> 05</p>
              <h2 id="skills-title">Tools I work with.</h2>
            </div>
            <p className="section-note">A practical mix for building and shipping complete products.</p>
          </div>
          <div className="skill-groups">
            <div className="skill-group">
              <h3>Frontend</h3>
              <p>JavaScript, TypeScript, React, Next.js, Redux Toolkit, GraphQL, HTML, CSS</p>
            </div>
            <div className="skill-group">
              <h3>Backend</h3>
              <p>Node.js, Express, NestJS, Python, FastAPI, MongoDB, MySQL, PostgreSQL</p>
            </div>
            <div className="skill-group">
              <h3>Infrastructure</h3>
              <p>Linux, Docker, NGINX, VPS, PM2, Git, GitHub</p>
            </div>
          </div>
        </section>

        <section className="contact-panel" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">HAVE A PROJECT IN MIND? <span className="eyebrow-divider">/</span> SAY HELLO</p>
          <div className="contact-row">
            <h2 id="contact-title">Let’s make something useful.</h2>
            <a className="contact-link" href="mailto:xushnudbek76n@gmail.com">xushnudbek76n@gmail.com <span aria-hidden="true">↗</span></a>
          </div>
          <PortfolioBrief />
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-home" href="#top">Xushnudbek Hamilton <span aria-hidden="true">↑</span></a>
        <a href="https://github.com/Xushnudbek76" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>
        <span>© 2026 XUSHNUDBEK HAMILTON</span>
      </footer>
      </div>
    </>
  );
}

createRoot(document.getElementById('portfolio-root')).render(<PortfolioApp />);
