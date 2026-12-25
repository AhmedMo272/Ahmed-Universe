import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import "./navbar.css";

const links = [
  {
    name: "Home",
    id: "hero",
  },
  {
    name: "Journey",
    id: "journey",
  },
  {
    name: "Projects",
    id: "projects",
  },
  {
    name: "Memories",
    id: "beyond",
  },
  {
    name: "Vision",
    id: "vision",
  },
  {
    name: "Contact",
    id: "contact",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }

    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo-container">
        <div className="navbar-icon-bg">
          <img src="/assets/images/logo.png" alt="icon" />
        </div>
        <div className="navbar-logo">AHMED VERSE</div>
      </div>

      <div className={`navbar-links ${open ? "active" : ""}`}>
        {links.map((link, index) => (
          <button key={index} onClick={() => scrollToSection(link.id)}>
            {link.name}
          </button>
        ))}
      </div>

      <button
        className="mobile-toggle"
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <HiX /> : <HiOutlineMenuAlt3 />}
      </button>
    </nav>
  );
};

export default Navbar;
