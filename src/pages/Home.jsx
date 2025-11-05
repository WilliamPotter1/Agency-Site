import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">We Create Digital Experiences That Matter</h1>
          <p className="hero-subtitle">
            Transforming ideas into innovative digital solutions that drive growth and engagement.
          </p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">Our Services</Link>
            <Link to="/contact" className="btn btn-secondary">Get Started</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-image-wrapper">
                <img src="/images/innovation.jpg" alt="Innovation" className="feature-image" />
              </div>
              <h3>Innovation</h3>
              <p>Cutting-edge solutions tailored to your business needs.</p>
            </div>
            <div className="feature-card">
              <div className="feature-image-wrapper">
                <img src="/images/expertise.jpg" alt="Expertise" className="feature-image" />
              </div>
              <h3>Expertise</h3>
              <p>Years of experience delivering exceptional results.</p>
            </div>
            <div className="feature-card">
              <div className="feature-image-wrapper">
                <img src="/images/performance.jpg" alt="Performance" className="feature-image" />
              </div>
              <h3>Performance</h3>
              <p>Fast, scalable, and optimized for success.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
