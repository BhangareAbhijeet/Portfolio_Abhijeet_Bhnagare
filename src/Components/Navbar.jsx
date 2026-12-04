import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const links = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Education", href: "#education" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const initialHash = window.location.hash;
    const navigationType = performance.getEntriesByType("navigation")[0]?.type;

    if (navigationType === "reload") {
      if (initialHash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}`
        );
      }
      window.setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }, 100);
    } else if (initialHash) {
      requestAnimationFrame(() => {
        document
          .getElementById(initialHash.slice(1))
          ?.scrollIntoView({ block: "start" });
      });
    }

    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) setActiveSection(`#${visibleSection.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">a<span>.</span></span>
          <span className="brand-name">Abhijeet Bhangare</span>
        </a>

        <div className="desktop-nav">
          {links.map((link) => (
            <a
              className={activeSection === link.href ? "nav-link is-active" : "nav-link"}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact">
            Let’s talk <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <Motion.div
            className="mobile-nav"
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            {links.map((link, index) => (
              <Motion.a
                href={link.href}
                key={link.href}
                onClick={closeMenu}
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduceMotion ? 0 : index * 0.035 }}
              >
                <span>0{index + 1}</span>
                {link.label}
                <FiArrowUpRight aria-hidden="true" />
              </Motion.a>
            ))}
            <a className="mobile-contact" href="#contact" onClick={closeMenu}>
              Get in touch <FiArrowUpRight aria-hidden="true" />
            </a>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
