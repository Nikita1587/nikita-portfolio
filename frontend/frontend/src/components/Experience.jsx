import React from 'react';

const Experience = () => (
  <section id="experience" className="section section-alt">
    <div className="container">
      <p className="section-kicker">Experience</p>
      <h2 className="section-title">Where I've worked</h2>

      <div className="timeline">
        <article className="exp-item featured">
          <div className="exp-head">
            <h3 className="exp-role">
              Full-Stack Developer Intern · <span className="exp-org">Strictly Post Production</span>
            </h3>
            <span className="exp-dates">Feb 2026 – Aug 2026 · Sweden</span>
          </div>
          <p className="exp-lead">
            Core developer on <strong>Sandtimer</strong>, a production media-review platform used by
            film and TV post-production teams. Leading contributor to the codebase with 430+ commits
            across frontend, backend, and database.
          </p>
          <ul className="exp-bullets">
            <li>Built global transcript search end-to-end: a React filter UI, a Supabase Edge Function (Deno) search API, and a PostgreSQL speaker table with sync triggers and full-text indexing — results jump the video player to the matched word.</li>
            <li>Integrated and tuned AI speech-to-text (OpenAI Whisper → Deepgram Nova-3), including per-word speaker diarization and a boundary-correction algorithm that eliminated speaker bleed between sentences.</li>
            <li>Developed the Reality Log module: timecoded review comments synced live via Supabase Realtime (WebSockets), duplicate-timecode detection, and export to DOCX, TXT, and Avid marker formats.</li>
            <li>Built the collaborative transcript editor: segment split/merge/delete, bulk speaker reassignment, undo/redo, word-level timestamp anchoring, and autosave.</li>
            <li>Hardened the media upload pipeline with resumable retry at every failure stage over Google Cloud Storage signed URLs, and wrote Row-Level Security policies governing shared-project access.</li>
            <li>Implemented professional video-review UX: JKL shuttle shortcuts, variable playback speeds, draggable/resizable floating panels, and frame-accurate timecode handling.</li>
          </ul>
        </article>

        <article className="exp-item">
          <div className="exp-head">
            <h3 className="exp-role">
              Legal Associate · <span className="exp-org">Joshi &amp; Lokhande Legal Services LLP</span>
            </h3>
            <span className="exp-dates">2017 – 2019 · Pune, India</span>
          </div>
          <p className="exp-lead">
            Managed client consultations, case preparation, and professional legal drafting for
            civil and criminal matters, maintaining high standards of confidentiality.
          </p>
        </article>

        <article className="exp-item">
          <div className="exp-head">
            <h3 className="exp-role">
              Assistant Professor · <span className="exp-org">TMV's Lokmanya Tilak Law College</span>
            </h3>
            <span className="exp-dates">2013 – 2015 · Pune, India</span>
          </div>
          <p className="exp-lead">
            Delivered undergraduate courses in Constitutional Law and Criminal Justice to cohorts of
            60+ students, and mentored students in academic research.
          </p>
        </article>

        <article className="exp-item">
          <div className="exp-head">
            <h3 className="exp-role">
              Legal Associate · <span className="exp-org">Adv. Pravin Lokhande</span>
            </h3>
            <span className="exp-dates">2010 – 2013 · Pune, India</span>
          </div>
          <p className="exp-lead">
            Assisted in high-profile criminal cases, conducted in-depth legal research, and built
            strong foundations in case strategy, evidence analysis, and courtroom procedure.
          </p>
        </article>
      </div>
    </div>
  </section>
);

export default Experience;
