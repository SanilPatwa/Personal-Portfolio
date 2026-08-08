import { navLinks } from '../data/content';

export default function Navbar() {
  const handleResumeClick = (e) => {
    // Update href once you have a real CV link
    e.preventDefault();
    alert('Attach your CV file and update the href on the Resume button in Navbar.jsx');
  };

  return (
    <header>
      <nav className="wrap">
        <div className="logo">
          Sanil <span className="dev">.dw/systems</span>
        </div>
        <div className="navlinks">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="btn-cv" href="#" id="cv-link" onClick={handleResumeClick}>
          Resume ↓
        </a>
      </nav>
    </header>
  );
}
