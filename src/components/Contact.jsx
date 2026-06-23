import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2>Get In Touch</h2>

        <p className="contact-text">
          I'm always open to internship opportunities, collaborations,
          and exciting software development projects.
        </p>

        <div className="contact-cards">
          <div className="contact-card">
            <h3>📧 Email</h3>
            <p>vk6365032@gmail.com</p>
          </div>

          <div className="contact-card">
            <h3>📱 Phone</h3>
            <p>+91 8126463391</p>
          </div>

          <div className="contact-card">
            <h3>🎓 Education</h3>
            <p>B.Tech CSE (2023-2027)</p>
          </div>
        </div>

        <div className="social-links">
          <a
            href="mailto:vk6365032@gmail.com"
            className="social-btn"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/vikrant-kumar-6aa894311"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;