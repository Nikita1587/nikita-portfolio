import React from 'react';

const Contact = () => (
  <>
    <section id="contact" className="contact">
      <div className="container">
        <h2>Let's build something</h2>
        <p>
          I'm open to full-stack and AI-focused engineering roles. The fastest way to reach me is by
          email — I usually reply the same day.
        </p>
        <div className="contact-actions">
          <a className="btn btn-primary" href="mailto:nikitanandumore@gmail.com">nikitanandumore@gmail.com</a>
          <a className="btn btn-ghost" href="https://github.com/nikita150187" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="https://linkedin.com/in/nikita-taware-702063240" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
    <footer className="footer-note">
      © {new Date().getFullYear()} Nikita Taware · Built with React &amp; Vite
    </footer>
  </>
);

export default Contact;
