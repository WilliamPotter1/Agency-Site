import { useEffect, useState } from 'react'
import './About.css'

const About = () => {
  const [titleDisplay, setTitleDisplay] = useState('')
  const [introDisplay, setIntroDisplay] = useState('')
  
  const fullTitle = 'About Us'
  const fullIntro = 'A Miami-based software development agency that combines US-based accountability with global efficiency to deliver exceptional results.'

  useEffect(() => {
    // Animate title letter by letter
    let titleIndex = 0
    let titleInterval = null
    let introInterval = null

    titleInterval = setInterval(() => {
      if (titleIndex <= fullTitle.length) {
        setTitleDisplay(fullTitle.slice(0, titleIndex))
        titleIndex++
      } else {
        clearInterval(titleInterval)
        titleInterval = null
      }
    }, 100)

    // Animate intro sentence by sentence (with delay after title)
    const introTimeout = setTimeout(() => {
      let introIndex = 0
      introInterval = setInterval(() => {
        if (introIndex <= fullIntro.length) {
          setIntroDisplay(fullIntro.slice(0, introIndex))
          introIndex++
        } else {
          clearInterval(introInterval)
          introInterval = null
        }
      }, 30)
    }, fullTitle.length * 100 + 300)

    return () => {
      if (titleInterval) clearInterval(titleInterval)
      if (introInterval) clearInterval(introInterval)
      clearTimeout(introTimeout)
    }
  }, [])

  const expertiseItems = [
    {
      title: 'Web & API Development',
      tech: 'Python, Node.js, Django, React, Angular',
      icon: '💻'
    },
    {
      title: 'Cloud & DevOps',
      tech: 'Azure, AWS, GCP, Docker, Kubernetes',
      icon: '☁️'
    },
    {
      title: 'Mobile Development',
      tech: 'Flutter, React Native, Swift, Kotlin',
      icon: '📱'
    },
    {
      title: 'Blockchain & Web3',
      tech: 'Solidity, Rust, Web3.js, DeFi',
      icon: '⛓️'
    },
    {
      title: 'Enterprise Solutions',
      tech: '.NET, C#, SQL Server, Blazor',
      icon: '🏢'
    },
    {
      title: 'AI/ML Integration',
      tech: 'Python, LLM fine-tuning, Data Pipelines',
      icon: '🤖'
    }
  ]

  return (
    <div className="about">
      <section className="about-hero">
        <div className="container">
          <h1 className="animated-title">
            {titleDisplay.split('').map((letter, index) => (
              <span key={index} className="letter" style={{ animationDelay: `${index * 0.1}s` }}>
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
            <span className="cursor">|</span>
          </h1>
          <p className="animated-intro">
            {introDisplay}
          </p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-section">
            <h2>Our Value Proposition</h2>
            <div className="value-prop-card">
              <h3>"US-Based Accountability + Offshore Efficiency"</h3>
              <p>
                Clients get local trust through our Miami-based company handling contracts, 
                meetings, and compliance, while we deliver global talent at competitive rates. 
                You don't need to worry about recruiting, training, or turnover—we manage 
                vetted senior engineers across multiple specialties.
              </p>
            </div>
          </div>

          <div className="about-section">
            <h2>Company Structure</h2>
            <div className="structure-grid">
              <div className="structure-item">
                <h3>Legal Entity</h3>
                <p>
                  <strong>Miami-based LLC</strong> - The most common starting point in Miami for 
                  flexibility, liability protection, and tax simplicity. This structure allows us 
                  to scale and potentially bring in investors as we grow.
                </p>
              </div>
              <div className="structure-item">
                <h3>Operating Model</h3>
                <p>
                  We act as your <strong>US-facing partner</strong> handling all sales, contracts, 
                  and client relationships. Our offshore developers are part of a managed network. 
                  Clients only deal with our Miami company, ensuring seamless communication and 
                  accountability.
                </p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Our Approach</h2>
            <p>
              We believe in transparency. Rather than hiding that developers are offshore, 
              we frame it as a strength: <strong>"We manage vetted senior engineers across 
              multiple specialties, so you don't have to worry about recruiting, training, 
              or turnover."</strong>
            </p>
            <p>
              Our proof points include the breadth of our capabilities—from Python and .NET 
              to Blockchain and AI/ML—and our commitment to delivering case studies and 
              pilot projects to build trust with every client.
            </p>
          </div>

          <div className="about-section">
            <h2 className="expertise-title">Our Expertise</h2>
            <div className="expertise-grid">
              {expertiseItems.map((item, index) => (
                <div key={index} className="expertise-item">
                  <div className="expertise-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
