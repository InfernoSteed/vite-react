import './App.css'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  link?: string
  image?: string
}

function App() {
  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and responsive design.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, team collaboration features, and analytics dashboard.",
      technologies: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
      link: "#"
    },
    {
      id: 3,
      title: "AI Content Generator",
      description: "AI-powered content generation tool using modern language models to create marketing copy, blog posts, and social media content.",
      technologies: ["Python", "React", "OpenAI API", "PostgreSQL"],
      link: "#"
    },
    {
      id: 4,
      title: "Real Estate Portal",
      description: "Property listing and management platform with advanced search, virtual tours, and integrated mortgage calculators.",
      technologies: ["Next.js", "GraphQL", "AWS", "MapBox"],
      link: "#"
    },
    {
      id: 5,
      title: "Health & Fitness Tracker",
      description: "Mobile-first fitness tracking application with workout plans, nutrition tracking, and progress analytics.",
      technologies: ["React Native", "Redux", "Express", "MySQL"],
      link: "#"
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description: "Comprehensive analytics dashboard for managing multiple social media accounts with scheduling and reporting features.",
      technologies: ["Vue.js", "Node.js", "Redis", "Chart.js"],
      link: "#"
    }
  ]

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Building Digital Excellence</h1>
          <p className="hero-subtitle">
            Transform your ideas into powerful web applications with modern technology and expert craftsmanship
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">View Portfolio</button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2 className="section-title">What We Offer</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">⚡</div>
            <h3>Fast Performance</h3>
            <p>Lightning-fast applications optimized for speed and efficiency</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Beautiful interfaces that work seamlessly across all devices</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔒</div>
            <h3>Secure & Reliable</h3>
            <p>Enterprise-grade security and 99.9% uptime guarantee</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🚀</div>
            <h3>Scalable Solutions</h3>
            <p>Architecture that grows with your business needs</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Explore our portfolio of successful projects delivered to clients worldwide
        </p>
        <div className="portfolio-grid">
          {projects.map(project => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-card-header">
                <h3>{project.title}</h3>
              </div>
              <p className="portfolio-description">{project.description}</p>
              <div className="technologies">
                {project.technologies.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} className="portfolio-link">
                  View Project →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start Your Project?</h2>
        <p>Let's work together to bring your vision to life</p>
        <button className="btn btn-primary">Contact Us</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Professional Portfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
