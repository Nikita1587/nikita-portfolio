import React from 'react';

const Header = () => (
  <>
    <nav className="nav">
      <div className="container nav-inner">
        <span className="nav-brand">Nikita Taware</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>

    <header className="hero">
      <div className="container">
        <span className="hero-eyebrow">Full-Stack Developer · AI · Sweden</span>
        <h1 className="hero-name">Nikita Taware</h1>
        <p className="hero-title">Full-Stack Developer &nbsp;·&nbsp; AWS Certified AI Practitioner</p>

        <div className="hero-badges">
          <span className="badge">React &amp; TypeScript</span>
          <span className="badge">Node.js &amp; Supabase</span>
          <span className="badge">AI / Speech-to-Text</span>
          <span className="badge">Former Legal Professional</span>
        </div>

        <p className="hero-summary">
          Full-Stack Developer and AWS Certified AI Practitioner completing a production-level
          internship in Sweden. I pair seven years of legal practice with modern full-stack
          engineering — building real features across frontend, backend, and database in a live
          media-review platform.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">View my work</a>
          <a className="btn btn-ghost" href="https://github.com/nikita150187" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="https://linkedin.com/in/nikita-taware-702063240" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn btn-ghost" href="mailto:nikitanandumore@gmail.com">Email</a>
        </div>
      </div>
    </header>
  </>
);

export default Header;
