
import './App.css'

function App() {
  const pipeline = [
    {
      number: '01',
      title: 'Code Checkout',
      description: 'GitHub Actions fetches the source code from the repository.'
    },
    {
      number: '02',
      title: 'Install Dependencies',
      description: 'npm ci installs all required project dependencies.'
    },
    {
      number: '03',
      title: 'Code Quality',
      description: 'ESLint checks the code for errors and issues.'
    },
    {
      number: '04',
      title: 'Testing',
      description: 'Vitest runs test cases to verify the React application.'
    },
    {
      number: '05',
      title: 'Build',
      description: 'Vite generates the production-ready application.'
    },
    {
      number: '06',
      title: 'Deployment',
      description: 'Vercel deploys the application to the web.'
    }
  ]

  const technologies = [
    'React',
    'Vite',
    'GitHub Actions',
    'Vitest',
    'ESLint',
    'Vercel'
  ]

  return (
    <div className="app">

      <header className="hero">
        <span className="tag">CI/CD PROJECT</span>

        <h1>React With GitHub Actions</h1>

        <p className="subtitle">
          Automating Code Quality, Testing, Building and Deployment
        </p>

        <p className="intro">
          This project demonstrates how GitHub Actions automates
          the development workflow of a React application.
          Whenever code is pushed to GitHub or a pull request
          is created, the workflow runs automatically.
        </p>

        <a
          className="visit-btn"
          href="https://react-github-actions-xi.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          Visit Live Website ↗
        </a>
      </header>

      <section className="section">
        <h2>How CI/CD Works</h2>
        <p className="section-text">
          Our GitHub Actions workflow contains four main jobs.
        </p>

        <div className="pipeline">
          {pipeline.map((step) => (
            <div className="pipeline-card" key={step.number}>
              <span className="number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>GitHub Actions Jobs</h2>

        <div className="jobs">
          <div className="job-card">
            <h3>1. Lint Job</h3>
            <p>Checks the code using ESLint.</p>
          </div>

          <div className="job-card">
            <h3>2. Test Job</h3>
            <p>Runs React component tests using Vitest.</p>
          </div>

          <div className="job-card">
            <h3>3. Build Job</h3>
            <p>Builds the application after lint and test jobs succeed.</p>
          </div>

          <div className="job-card">
            <h3>4. Deployment Job</h3>
            <p>Deploys the production application to Vercel after the previous jobs succeed.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Technologies Used</h2>

        <div className="tech-list">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      <footer>
        <h3>React + Vite + GitHub Actions</h3>
        <p>Automated CI/CD Pipeline Project</p>
        <p>Developed as an academic project.</p>
      </footer>

    </div>
  )
}

export default App
