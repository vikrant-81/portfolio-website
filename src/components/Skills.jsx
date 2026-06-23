import "../styles/Skills.css";

function Skills() {
  const skills = [
    "💻 HTML",
    "🎨 CSS",
    "⚡ JavaScript",
    "⚛ React",
    "🟢 Node.js",
    "🍃 MongoDB",
    "🔧 Git & GitHub",
    "☕ Java",
  ];

  return (
    <section
      className="skills"
      id="skills"
      data-aos="zoom-in"
    >
      <div className="skills-container">
        <h2>My Skills</h2>

        <p className="skills-text">
          Technologies and tools I use to build modern applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;