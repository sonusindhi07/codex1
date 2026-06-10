const templateCards = [
  { name: 'Executive', accent: '#ff725e', role: 'Product Leader' },
  { name: 'Modern', accent: '#7c5cff', role: 'Data Scientist' },
  { name: 'Creative', accent: '#13b7a3', role: 'UX Designer' },
  { name: 'Classic', accent: '#f0b429', role: 'Finance Manager' }
]

const stats = [
  { value: '15M+', label: 'resumes created' },
  { value: '10M+', label: 'examples explored' },
  { value: '4.8/5', label: 'average rating' },
  { value: '28k', label: 'interviews last month' }
]

const features = [
  {
    title: 'AI resume writing',
    text: 'Turn plain job history into focused, recruiter-ready bullets with role-aware suggestions.',
    icon: '✦'
  },
  {
    title: 'ATS score checks',
    text: 'Spot formatting, keyword, grammar, and readability issues before you apply.',
    icon: '✓'
  },
  {
    title: 'One-click tailoring',
    text: 'Paste a job post and instantly adapt your summary, skills, and experience sections.',
    icon: '↗'
  },
  {
    title: 'Cover letters included',
    text: 'Create a matching cover letter that carries the same tone, design, and role fit.',
    icon: '✉'
  }
]

const steps = [
  'Pick a recruiter-tested template',
  'Add your experience or import an old resume',
  'Improve each section with smart prompts',
  'Download, tailor, and track every application'
]

function ResumePreview() {
  return (
    <div className="resume-stage" aria-label="Resume preview collage">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <article className="resume-paper main-paper">
        <div className="resume-header">
          <div>
            <span className="eyebrow">ALEX MORGAN</span>
            <h3>Senior Product Manager</h3>
          </div>
          <div className="score-pill">ATS 96%</div>
        </div>
        <div className="resume-columns">
          <div className="resume-main">
            <span className="line long" />
            <span className="line" />
            <span className="line medium" />
            <div className="section-mark">Experience</div>
            <span className="line long" />
            <span className="line medium" />
            <span className="line" />
            <div className="section-mark">Projects</div>
            <span className="line long" />
            <span className="line short" />
          </div>
          <aside className="resume-side">
            <div className="avatar" />
            <span className="line" />
            <span className="line short" />
            <div className="skill-chip">Strategy</div>
            <div className="skill-chip">Analytics</div>
            <div className="skill-chip">Leadership</div>
          </aside>
        </div>
      </article>
      <article className="resume-paper ghost-paper left-paper">
        <span className="line medium" />
        <span className="line" />
        <span className="line short" />
      </article>
      <article className="resume-paper ghost-paper right-paper">
        <span className="line" />
        <span className="line medium" />
        <span className="line short" />
      </article>
      <div className="floating-note note-top">AI Writer</div>
      <div className="floating-note note-bottom">Job Match +34%</div>
    </div>
  )
}

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="ResumeFlow home">
          <span className="brand-mark">R</span>
          <span>ResumeFlow</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#templates">Resume</a>
          <a href="#features">AI Tools</a>
          <a href="#job-search">Job Search</a>
          <a href="#reviews">Reviews</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="nav-actions">
          <button className="link-button">Sign in</button>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker">AI resume builder, checker, and job tailoring</p>
            <h1>Land more interviews with a resume that feels unmistakably you.</h1>
            <p className="hero-lede">
              Create polished, ATS-ready resumes and matching cover letters with smart writing prompts,
              flexible layouts, and instant job-description matching.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-large">Build Your Resume</button>
              <button className="btn btn-secondary btn-large">Get Your Resume Score</button>
            </div>
            <div className="trust-row" aria-label="Customer rating and interview stats">
              <div className="stars">★★★★★</div>
              <span>4.8 rating from job seekers</span>
              <span className="dot" />
              <span>28,452 users landed interviews last month</span>
            </div>
          </div>
          <ResumePreview />
        </section>

        <section className="template-section" id="templates">
          <div className="section-heading">
            <p className="kicker">Templates for every career path</p>
            <h2>Pick a template and build your resume in minutes.</h2>
          </div>
          <div className="template-grid">
            {templateCards.map((template) => (
              <article className="template-card" key={template.name} style={{ '--accent': template.accent }}>
                <div className="mini-resume">
                  <div className="mini-top" />
                  <span />
                  <span />
                  <span className="short" />
                  <div className="mini-block" />
                  <span />
                </div>
                <div>
                  <h3>{template.name}</h3>
                  <p>{template.role}</p>
                </div>
                <button className="template-link">Start with this template</button>
              </article>
            ))}
          </div>
        </section>

        <section className="stats-strip" aria-label="ResumeFlow impact statistics">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="split-section" id="features">
          <div className="section-heading align-left">
            <p className="kicker">Fully equipped for modern applications</p>
            <h2>Everything you need to write, check, tailor, and send a stronger application.</h2>
            <p>
              ResumeFlow blends clean design with practical AI assistance so you can move from blank
              page to confident application without stitching together four different tools.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow" id="job-search">
          <div className="workflow-card">
            <p className="kicker">One place for your whole job search</p>
            <h2>Start with a resume that lands interviews, then tailor it to every role.</h2>
            <ol>
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="job-board-card">
            <div className="board-header">
              <span>Application tracker</span>
              <strong>Match score</strong>
            </div>
            <div className="job-row active">
              <span>Product Lead · Remote</span>
              <strong>94%</strong>
            </div>
            <div className="job-row">
              <span>Growth PM · New York</span>
              <strong>87%</strong>
            </div>
            <div className="job-row">
              <span>Strategy Manager · Austin</span>
              <strong>81%</strong>
            </div>
          </div>
        </section>

        <section className="review-section" id="reviews">
          <div className="quote-card">
            <span className="quote-mark">“</span>
            <h2>One week and four interviews later, I finally had a resume that told the right story.</h2>
            <p>Jenica, Solutions Engineer</p>
          </div>
          <div className="review-copy">
            <p className="kicker">Trusted by executives and first-time applicants</p>
            <h2>Designed to look human, polished, and easy for recruiters to read.</h2>
            <p>
              Use concise sections, personal strengths, projects, achievements, languages, and custom
              blocks to present more than a list of responsibilities.
            </p>
          </div>
        </section>

        <section className="final-cta" id="pricing">
          <p className="kicker">Ready when you are</p>
          <h2>Your resume is an extension of yourself — make one that is truly you.</h2>
          <button className="btn btn-primary btn-large">Build Your Resume</button>
        </section>
      </main>
    </div>
  )
}

export default App
