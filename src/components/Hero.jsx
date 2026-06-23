import "../styles/Hero.css";
import profileImage from "../assets/image/vikrant.png";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      data-aos="fade-right"
    >
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Vikrant Kumar 👋</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p>
          Passionate about building modern web applications using React,
          JavaScript, Node.js, and MongoDB.
        </p>

        <div className="hero-buttons">
          <button>View Resume</button>
          <button>Contact Me</button>
        </div>
      </div>

      <div className="hero-image">
        <img src={profileImage} alt="Profile" />
      </div>
    </section>
  );
}

export default Hero;