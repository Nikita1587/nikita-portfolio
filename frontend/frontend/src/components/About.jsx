import React from 'react';

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <p className="section-kicker">About</p>
      <h2 className="section-title">A developer with an unusual background</h2>
      <p className="about-text">
        I'm a results-driven Full-Stack Developer and AWS Certified AI Practitioner, currently
        completing a production-level internship in Sweden. My background is unusual: before moving
        into software I spent over seven years as a legal professional, and that experience shapes
        how I work today — careful attention to detail, clear communication, and a strong sense of
        confidentiality and responsibility.
      </p>
      <p className="about-text" style={{ marginTop: '1rem' }}>
        Since retraining as a developer I've worked hands-on across the full development
        lifecycle — from responsive React frontends to Node.js and Supabase backends — shipping
        real features in a live production environment. I'm a fast learner, a reliable team player,
        and I care about building software that is efficient, user-friendly, and genuinely useful.
      </p>
    </div>
  </section>
);

export default About;
