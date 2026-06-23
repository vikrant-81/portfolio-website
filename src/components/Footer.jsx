import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2>Vikrant Kumar</h2>

        <p>
          Full Stack Developer | B.Tech CSE Student
        </p>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © 2026 Vikrant Kumar. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;