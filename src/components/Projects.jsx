import "../styles/Projects.css";

function Projects() {
  const projects = [
    {
      title: "Privacy Identity and Key Management System",
      description:
        "A secure cloud-based system designed to manage digital identities and encryption keys while ensuring privacy, authentication, and data protection. Developed using React, Flask, SQLite, and modern security principles.",
      technologies: "React, Flask, SQLite, JavaScript",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive portfolio website showcasing skills, projects, education, and professional achievements using React and modern CSS.",
      technologies: "React, HTML, CSS, JavaScript",
    },
    {
      title: "Student Management System",
      description:
        "A CRUD-based application for managing student records, attendance, and academic information efficiently.",
      technologies: "Java, MySQL",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2>My Projects</h2>

        <p className="projects-text">
          Here are some of the projects that showcase my technical skills,
          problem-solving abilities, and development experience.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                <strong>Technologies:</strong> {project.technologies}
              </div>

              <div className="project-buttons">
                <button>GitHub</button>
                <button>Live Demo</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;