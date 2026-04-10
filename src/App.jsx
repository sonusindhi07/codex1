const features = [
  {
    title: 'ATS-Friendly Templates',
    text: 'Choose from recruiter-approved layouts designed to pass applicant tracking systems.'
  },
  {
    title: 'Step-by-Step Builder',
    text: 'Our guided editor helps you write stronger bullet points with less effort.'
  },
  {
    title: 'Expert Content Tips',
    text: 'Get role-specific suggestions and examples tailored to your experience level.'
  }
]

const testimonials = [
  {
    quote:
      'I landed three interviews in a week after updating my resume here. The templates look premium and modern.',
    name: 'Jordan M.',
    role: 'Marketing Specialist'
  },
  {
    quote:
      'The builder made it easy to translate my work history into impact-focused achievements.',
    name: 'Priya R.',
    role: 'Operations Analyst'
  }
]

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="logo">ResumeSpark</div>
        <nav>
          <a href="#templates">Templates</a>
          <a href="#features">Features</a>
          <a href="#reviews">Reviews</a>
          <button className="btn btn-light">Sign In</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="badge">Rated 4.8/5 by 1M+ job seekers</p>
          <h1>Create a Professional Resume in Minutes</h1>
          <p>
            Build a job-winning resume with polished templates, smart suggestions, and real-time feedback.
          </p>
          <div className="actions">
            <button className="btn btn-primary">Build My Resume</button>
            <button className="btn btn-outline">See Templates</button>
          </div>
          <small>No credit card required · Instant download</small>
        </div>
        <div className="hero-card" id="templates">
          <h3>Modern Executive Template</h3>
          <ul>
            <li>Optimized for ATS scanners</li>
            <li>One-click formatting</li>
            <li>Custom section ordering</li>
            <li>PDF + DOCX export</li>
          </ul>
          <button className="btn btn-primary full">Use This Template</button>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Everything You Need to Get Hired Faster</h2>
        <div className="grid">
          {features.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews" id="reviews">
        <h2>Success Stories</h2>
        <div className="grid two">
          {testimonials.map((item) => (
            <article key={item.name} className="testimonial">
              <p>“{item.quote}”</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Build Your Best Resume Yet?</h2>
        <p>Join thousands of professionals who found jobs faster with ResumeSpark.</p>
        <button className="btn btn-primary">Start for Free</button>
      </section>
    </div>
  )
}

export default App
