const sandtimer = [
  {
    icon: '🔍',
    title: 'Global Transcript Search',
    description:
      'End-to-end search across transcripts: a React filter UI, a Supabase Edge Function (Deno) search API, and a PostgreSQL speaker table with sync triggers and full-text indexing. Clicking a result jumps the video player straight to the matched word.',
    tags: ['React', 'Deno Edge Functions', 'PostgreSQL', 'Full-Text Search'],
  },
  {
    icon: '🎙️',
    title: 'AI Speech-to-Text & Diarization',
    description:
      'Integrated and tuned automatic transcription (OpenAI Whisper → Deepgram Nova-3) with per-word speaker labels, plus a boundary-correction algorithm that eliminated speaker "bleed" between sentences.',
    tags: ['Deepgram Nova-3', 'OpenAI Whisper', 'Node.js', 'Diarization'],
  },
  {
    icon: '📝',
    title: 'Reality Log — Live Review Comments',
    description:
      'Timecoded review comments synced live between reviewers via Supabase Realtime (WebSockets), with duplicate-timecode detection and export to DOCX, TXT, and Avid marker formats.',
    tags: ['Supabase Realtime', 'WebSockets', 'DOCX Export'],
  },
  {
    icon: '✂️',
    title: 'Collaborative Transcript Editor',
    description:
      'A real-time editor for transcripts: segment split / merge / delete, bulk speaker reassignment, undo/redo, word-level timestamp anchoring, and autosave.',
    tags: ['React', 'Redux Toolkit', 'Supabase'],
  },
  {
    icon: '☁️',
    title: 'Resumable Upload Pipeline',
    description:
      'Hardened the media upload flow with resumable retry at every failure stage over Google Cloud Storage signed URLs, backed by Row-Level Security policies governing shared-project access.',
    tags: ['Google Cloud Storage', 'Signed URLs', 'PostgreSQL RLS'],
  },
  {
    icon: '🎬',
    title: 'Professional Video-Review UX',
    description:
      'Editor-grade review controls: JKL shuttle shortcuts, variable playback speeds, draggable/resizable floating panels, and frame-accurate timecode handling.',
    tags: ['React', 'Video', 'Keyboard UX'],
  },
];

const learning = [
  {
    title: 'Weather App',
    description:
      'A dynamic weather app built with React and the OpenWeatherMap API — real-time data in a clean, responsive UI.',
    image: '/nikita-portfolio/images/weather-App.JPG',
  },
  {
    title: 'Car Selling App',
    description:
      'A responsive React UI for a car dealership, with modern card design, flexbox layout, and pricing display.',
    image: '/nikita-portfolio/images/selling-cars-app.JPG',
  },
  {
    title: 'Express & MongoDB Project',
    description:
      'Backend CRUD app using Express and MongoDB — routing, database integration, and API structure.',
    image: '/nikita-portfolio/images/Express-and-MongoDB.JPG',
  },
  {
    title: 'Typing Game',
    description:
      'A typing-speed game made with React, featuring timers, score logic, and real-time feedback.',
    image: '/nikita-portfolio/images/typing-game.JPG',
  },
  {
    title: 'Serenity Spa Website',
    description:
      'A responsive site for a fictional spa, with booking and service pages using modern web design.',
    image: '/nikita-portfolio/images/Spa-project.JPG',
  },
  {
    title: 'Book Gallery',
    description:
      'A visual gallery of books built with JavaScript and CSS Grid, including filtering options.',
    image: '/nikita-portfolio/images/Book-gallery.JPG',
  },
  {
    title: 'Card Making Project',
    description:
      'Creative card design with HTML, CSS, and JavaScript — focused on layout, colour, and interactivity.',
    image: '/nikita-portfolio/images/Card-making.JPG',
  },
  {
    title: 'Frontend Landing Page',
    description:
      'A responsive landing page using modern CSS and clean layout practices.',
    image: '/nikita-portfolio/images/frontend-1.JPG',
  },
];

const shots = [
  {
    src: '/nikita-portfolio/images/sandtimer/02-transcript-diarization.png',
    caption: 'AI transcript with per-word speaker diarization, synced live to the video player.',
  },
  {
    src: '/nikita-portfolio/images/sandtimer/01-library.png',
    caption: 'Project media library — assets with thumbnails, timecodes, clip types, and people tags.',
  },
  {
    src: '/nikita-portfolio/images/sandtimer/03-transcript-editor.png',
    caption: 'Collaborative transcript editor alongside timecoded review comments.',
  },
  {
    src: '/nikita-portfolio/images/sandtimer/04-script-builder.png',
    caption: 'Script builder — drag transcript segments into a working script.',
  },
  {
    src: '/nikita-portfolio/images/sandtimer/05-reviews.png',
    caption: 'Client review player with frame-accurate, timecoded comments.',
  },
];

const Projects = () => (
  <section id="projects" className="section">
    <div className="container">
      <p className="section-kicker">Projects</p>
      <h2 className="section-title">What I've built</h2>

      <h3 className="subhead">Sandtimer — Internship (Production)</h3>
      <div className="projects-grid">
        {sandtimer.map((p) => (
          <article className="project-card" key={p.title}>
            <div className="project-icon" aria-hidden="true">{p.icon}</div>
            <h4 className="card-title">{p.title}</h4>
            <p className="card-desc">{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h3 className="subhead">Sandtimer in Action</h3>
      <div className="showcase-grid">
        {shots.map((s) => (
          <figure className="showcase-item" key={s.src}>
            <a href={s.src} target="_blank" rel="noopener noreferrer">
              <img src={s.src} alt={s.caption} loading="lazy" />
            </a>
            <figcaption className="showcase-cap">{s.caption}</figcaption>
          </figure>
        ))}
      </div>

      <h3 className="subhead">Learning Projects</h3>
      <div className="learning-grid">
        {learning.map((p) => (
          <article className="learning-card" key={p.title}>
            <img className="learning-img" src={p.image} alt={p.title} loading="lazy" />
            <div className="learning-body">
              <h4>{p.title}</h4>
              <p>{p.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
