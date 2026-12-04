import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="footer-signoff" href="#home">
          AB<span>.</span>
        </a>
        <p>Thoughtful software, built one good decision at a time.</p>
        <div className="footer-links">
          <a
            href="https://github.com/BhangareAbhijeet"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FiGithub aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/abhijeet-bhangare"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FiLinkedin aria-hidden="true" />
          </a>
          <a className="back-to-top" href="#home">
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>© {new Date().getFullYear()} Abhijeet Bhangare</span>
        <span>Designed &amp; developed with care.</span>
      </div>
    </footer>
  );
}

export default Footer;
