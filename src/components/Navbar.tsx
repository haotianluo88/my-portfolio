import ThemeToggle from './ThemeToggle';

interface NavbarLink {
  label: string;
  href: string;
}

const navLinks: NavbarLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">HL</a>

      <div className="navbar-nav">
        <ul>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <ThemeToggle />
        <button className="mobile-menu-btn" aria-label="Toggle menu">
          &#9776;
        </button>
      </div>
    </nav>
  );
}
