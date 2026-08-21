import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const links = [
    ['/', 'Home'],
    ['/industries', 'Project'],
    ['/services', 'Service'],
    ['/#blog', 'Blog'],
    ['/#contact', 'Contact Us'],
    ['/about', 'About Us'],
  ];
  return (
    <header className="navbar-wrap">
      <nav className="navbar container">
        <Link to="/" className="brand" aria-label="Dragon Agency home">
          <span className="brand-mark">◉</span>
          <span>
            <strong>DRAGON</strong>
            <small>MEDIA & PERFORMANCE</small>
          </span>
        </Link>
        <div className="nav-links">
          {links.map(([to,label]) => to.startsWith('/#') ? (
            <a key={label} href={to.slice(1)}>{label}</a>
          ) : (
            <NavLink key={label} to={to}>{label}</NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
