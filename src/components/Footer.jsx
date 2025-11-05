import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>DevAgency Miami</h3>
            <p>US-Based Accountability + Global Efficiency</p>
          </div>
          
          <div className="footer-links-section">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
          
          <div className="footer-contact">
            <p>Miami, Florida, USA</p>
            <p>info@devagencymiami.com</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} DevAgency Miami. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
