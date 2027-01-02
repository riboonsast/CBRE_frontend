import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>Property Search</strong>
          <p>Commercial property search and advisory resources.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/faq">FAQ</Link>
          <Link to="/inquiries/new">Contact</Link>
          <Link to="/services">Services</Link>
        </nav>
        <small>© {new Date().getFullYear()} Commercial Property Search</small>
      </div>
    </footer>
  );
}
