import "../styles/About.css";

function About() {
  return (
    <section
      className="about"
      id="about"
      data-aos="fade-left"
    >
      <div className="about-container">
        <h2>About Me</h2>

        <p>
          Hello! I'm Vikrant Kumar, a passionate Computer Science student and
          aspiring Full Stack Developer.
        </p>

        <p>
          I enjoy building modern web applications using React, JavaScript,
          Node.js, MongoDB, and other latest technologies.
        </p>

        <p>
          My goal is to become a Software Engineer and contribute to innovative
          projects that solve real-world problems.
        </p>

        <div className="about-info">
          <div className="info-card">
            <h3>Education</h3>
            <p>B.Tech - Computer Science Engineering</p>
          </div>

          <div className="info-card">
            <h3>Experience</h3>
            <p>Web Development Projects & Learning</p>
          </div>

          <div className="info-card">
            <h3>Location</h3>
            <p>India</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;