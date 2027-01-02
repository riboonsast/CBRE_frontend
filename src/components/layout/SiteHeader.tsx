import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/properties", label: "Properties" },
  { to: "/services", label: "Services" },
  { to: "/articles", label: "Insights" },
  { to: "/projects", label: "Projects" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Commercial Property Search home">
          <span className="brand-mark" aria-hidden="true">
            CP
          </span>
          <span>
            <strong>Property Search</strong>
            <small>Commercial real estate</small>
          </span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="text-link" to="/login">
            Log in
          </Link>
          <Link className="button button-small" to="/register">
            Join
          </Link>
        </div>
      </div>
    </header>
  );
}
