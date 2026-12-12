import { navLinks } from "../data/navigation";
import { profile } from "../data/profile";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <a href="#about" className="logo" aria-label="Home">
          {profile.initials}
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
