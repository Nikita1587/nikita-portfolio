import React from 'react';

const skills = [
  {
    group: 'Frontend',
    items: ['HTML5', 'CSS3 / SCSS', 'JavaScript (ES6+)', 'React 18', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'Vite'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'Supabase (RLS, triggers, migrations)', 'Deno Edge Functions', 'MongoDB', 'SQL'],
  },
  {
    group: 'Cloud & AI',
    items: ['AWS (Amazon Bedrock)', 'AWS Certified AI Practitioner', 'Google Cloud Storage', 'Deepgram', 'OpenAI Whisper'],
  },
  {
    group: 'Tools & Ways of Working',
    items: ['Git / GitHub', 'Swagger', 'VS Code', 'Linear', 'Agile / Scrum', 'Go (self-taught)'],
  },
];

const education = [
  { title: 'Backend Developer Program', sub: 'Sundsgårdens Folkhögskola, Sweden · Jan 2025 – Jun 2025' },
  { title: 'Frontend Developer Program', sub: 'Sundsgårdens Folkhögskola, Sweden · Aug 2024 – Jan 2025' },
  { title: 'LL.M. in Law', sub: 'Bharati Vidyapeeth University, Pune · 2012' },
  { title: 'LL.B. in Law', sub: 'Bharati Vidyapeeth University, Pune · 2010' },
  { title: 'B.A. in Arts', sub: 'Adarsh College, Mumbai · 2007' },
];

const certs = [
  { title: 'AWS Certified AI Practitioner', sub: '2026' },
  { title: 'SFI Course C & D', sub: 'Swedish language proficiency' },
  { title: 'Enrolled Advocate', sub: 'Maharashtra State Bar Council · 2010' },
  { title: 'All India Bar Examination', sub: 'Passed · 2011' },
];

const Resume = () => (
  <section id="skills" className="section section-alt">
    <div className="container">
      <p className="section-kicker">Skills &amp; Background</p>
      <h2 className="section-title">Skills, education &amp; certifications</h2>

      <div className="two-col">
        <div>
          {skills.map((s) => (
            <div className="skill-group" key={s.group}>
              <p className="skill-group-title">{s.group}</p>
              <div className="chips">
                {s.items.map((i) => (
                  <span className="chip" key={i}>{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="info-card">
            <h3>Education</h3>
            <ul className="timeline-list">
              {education.map((e) => (
                <li key={e.title}>
                  <div className="ti-title">{e.title}</div>
                  <div className="ti-sub">{e.sub}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="info-card">
            <h3>Certifications &amp; Licences</h3>
            <ul className="timeline-list">
              {certs.map((c) => (
                <li key={c.title}>
                  <div className="ti-title">{c.title}</div>
                  <div className="ti-sub">{c.sub}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Resume;
