import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-icon">🎓</span>
              <span>EduConnect</span>
            </Link>
            <p className="footer__tagline">
              Your trusted partner in education. Find colleges, secure loans, get expert
              counseling, and discover career opportunities — all in one place.
            </p>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Explore</h4>
            <Link to="/colleges" className="footer__link">Colleges</Link>
            <Link to="/loans" className="footer__link">Education Loans</Link>
            <Link to="/counseling" className="footer__link">Counseling</Link>
            <Link to="/jobs" className="footer__link">Jobs</Link>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Company</h4>
            <a href="#" className="footer__link">About Us</a>
            <a href="#" className="footer__link">Contact</a>
            <a href="#" className="footer__link">Careers</a>
            <a href="#" className="footer__link">Blog</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Legal</h4>
            <a href="#" className="footer__link">Privacy Policy</a>
            <a href="#" className="footer__link">Terms of Service</a>
            <a href="#" className="footer__link">Cookie Policy</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 EduConnect. All rights reserved.</p>
          <div className="footer__socials">
            <a href="#" className="footer__social" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#" className="footer__social" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" className="footer__social" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
