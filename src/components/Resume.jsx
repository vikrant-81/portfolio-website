import "../styles/Resume.css";
import resumePDF from "../assets/Resume/new resume.pdf";

function Resume() {
  return (
    <section className="resume" id="resume">
      <div className="resume-container">
        <h2>My Resume</h2>

        <p className="resume-text">
          View or download my latest resume to learn more about my education,
          skills, projects, and achievements.
        </p>

        <div className="timeline">
          <div className="timeline-item">
            <h3>B.Tech Computer Science Engineering</h3>
            <p>Currently pursuing my degree with a focus on software development and web technologies.</p>
          </div>

          <div className="timeline-item">
            <h3>Technical Skills</h3>
            <p>React.js, JavaScript, Java, HTML, CSS, Flask, SQLite, Git & GitHub.</p>
          </div>

          <div className="timeline-item">
            <h3>Major Project</h3>
            <p>Privacy Identity and Key Management System.</p>
          </div>
        </div>

        <div className="resume-buttons">
          <a
            href={resumePDF}
            target="_blank"
            rel="noreferrer"
            className="view-btn"
          >
            View Resume
          </a>

          <a
            href={resumePDF}
            download
            className="download-btn"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;