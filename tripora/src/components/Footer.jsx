import { Link } from 'react-router-dom';
import { Compass, Github, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <Compass size={24} />
            <span>TravelBot – Your AI Travel Guide</span>
          </div>
          <p className="footer-tagline">
            Don&apos;t just visit a place — experience it with TravelBot.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="#" aria-label="GitHub"><Github size={18} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/explore">Explore</Link>
          <Link to="/plan">Plan Trip</Link>
          <Link to="/chat">AI Chat</Link>
          <Link to="/favorites">Favorites</Link>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Tripora / TravelBot. Built for demo &amp; hackathon purposes.</p>
      </div>
    </footer>
  );
}
