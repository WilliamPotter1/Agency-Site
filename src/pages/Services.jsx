import './Services.css'

const Services = () => {
  // Tech icon mapping
  const techIcons = {
    'Python': '🐍',
    'Node.js': '📦',
    'Django': '🎸',
    'React': '⚛️',
    'Angular': '🅰️',
    'Azure': '🔵',
    'AWS': '📡',
    'GCP': '🔴',
    'Docker': '🐳',
    'Kubernetes': '☸️',
    'Flutter': '💙',
    'React Native': '📱',
    'Swift': '🦅',
    'Kotlin': '💚',
    'Solidity': '⛓️',
    'Rust': '🦀',
    'Web3.js': '🌐',
    'DeFi': '💎',
    '.NET': '⚫',
    'C#': '🔷',
    'SQL Server': '🗄️',
    'Blazor': '💜',
    'LLM': '🤖',
    'Data Pipelines': '📊'
  }

  const services = [
    {
      title: 'Web & API Development',
      description: 'Build and modernize applications, integrate APIs, and automate workflows using Python, Node.js, Django, React, and Angular.',
      icon: '💻',
      tech: 'Python, Node.js, Django, React, Angular'
    },
    {
      title: 'Cloud & DevOps',
      description: 'Cloud migrations, cost optimization, and scalable deployments with Azure, AWS, GCP, Docker, Kubernetes, and CI/CD pipelines.',
      icon: '☁️',
      tech: 'Azure, AWS, GCP, Docker, Kubernetes'
    },
    {
      title: 'Mobile Development',
      description: 'Cross-platform apps and modernization of legacy mobile apps using Flutter, React Native, Swift, and Kotlin.',
      icon: '📱',
      tech: 'Flutter, React Native, Swift, Kotlin'
    },
    {
      title: 'Blockchain & Web3',
      description: 'Smart contracts, NFT marketplaces, and decentralized apps built with Solidity, Rust, Web3.js, and DeFi protocols.',
      icon: '⛓️',
      tech: 'Solidity, Rust, Web3.js, DeFi'
    },
    {
      title: 'Enterprise Solutions',
      description: 'ERP extensions, custom portals, and legacy modernization using .NET, C#, SQL Server, Blazor, and Azure.',
      icon: '🏢',
      tech: '.NET, C#, SQL Server, Blazor'
    },
    {
      title: 'AI/ML Integration',
      description: 'Intelligent features, predictive analytics, and automation powered by Python, LLM fine-tuning, and data pipelines.',
      icon: '🤖',
      tech: 'Python, LLM, Data Pipelines'
    }
  ]

  // Function to render tech stack with icons
  const renderTechStack = (techString) => {
    const techList = techString.split(',').map(tech => tech.trim())
    return techList.map((tech, index) => (
      <span key={index} className="tech-item">
        <span className="tech-icon">{techIcons[tech] || '💼'}</span>
        <span className="tech-name">{tech}</span>
      </span>
    ))
  }

  return (
    <div className="services">
      <section className="services-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p className="services-intro">
            Comprehensive software development solutions with US-based accountability and global efficiency.
          </p>
        </div>
      </section>

      <section className="services-content">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tech">
                  <strong>Tech Stack:</strong>
                  <div className="tech-stack">
                    {renderTechStack(service.tech)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="business-models">
        <div className="container">
          <h2 className="section-title">Business Models</h2>
          <p className="models-intro">
            Choose the engagement model that best fits your business needs. We offer flexible pricing and delivery models to ensure optimal value for your investment.
          </p>
          <div className="models-grid">
            <div className="model-card">
              <div className="model-icon">📋</div>
              <h3>Fixed-Price Projects</h3>
              <p className="model-description">
                Perfect for well-defined projects with clear requirements and timelines. We provide a fixed cost and delivery schedule, giving you budget predictability and peace of mind.
              </p>
              <ul className="model-features">
                <li>✓ Defined scope and deliverables</li>
                <li>✓ Fixed budget and timeline</li>
                <li>✓ Ideal for MVP builds and migrations</li>
                <li>✓ No scope creep concerns</li>
              </ul>
              <div className="model-highlight">
                <strong>Best for:</strong> Startups, SMBs, and enterprises with clear project requirements
              </div>
            </div>
            <div className="model-card">
              <div className="model-icon">⏱️</div>
              <h3>Time & Materials</h3>
              <p className="model-description">
                Flexible hourly or daily rates for projects that evolve during development. Pay only for the time invested, with full transparency and regular progress updates.
              </p>
              <ul className="model-features">
                <li>✓ Hourly or daily billing rates</li>
                <li>✓ Adapt to changing requirements</li>
                <li>✓ Monthly progress reports</li>
                <li>✓ Scale team up or down as needed</li>
              </ul>
              <div className="model-highlight">
                <strong>Best for:</strong> Agile projects, ongoing maintenance, and evolving requirements
              </div>
            </div>
            <div className="model-card">
              <div className="model-icon">👥</div>
              <h3>Dedicated Development Teams</h3>
              <p className="model-description">
                Rent a complete development team on a monthly basis. Get dedicated senior engineers, full-time availability, and seamless integration with your workflows—all at a fraction of the cost of hiring locally.
              </p>
              <ul className="model-features">
                <li>✓ Monthly team rental</li>
                <li>✓ Dedicated senior engineers</li>
                <li>✓ 40+ hours/week availability</li>
                <li>✓ Cost-effective alternative to hiring</li>
              </ul>
              <div className="model-highlight">
                <strong>Best for:</strong> Startups, growing companies, and long-term projects
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
