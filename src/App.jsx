
import { useEffect } from "react";
import {
  Code2,
  Coffee,
  Database,
  ShieldCheck,
  BarChart3,
  Globe,
  Mail,
  Phone,
  MapPin,
  GitBranch,
  ExternalLink,
} from "lucide-react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "Binance Futures Testnet Trading Assistant",
    category: "Published Project",
    labelClass: "published",
    description:
      "A Python command-line assistant for Binance USD-M Futures Testnet, featuring market and limit order handling, input validation, logging and environment-based configuration.",
    tags: ["Python", "API", "Testnet", "Trading"],
    link: "https://agensi.io/skills/binance-futures-testnet-trading-assistant",
    linkText: "View Published Skill",
    featured: true,
  },
  {
    number: "02",
    title: "Password Security Tool",
    category: "Cybersecurity Project",
    labelClass: "cybersecurity",
    description:
      "A Python and Tkinter application that evaluates password strength, entropy and complexity, checks common passwords, supports password generation and provides security analysis.",
    tags: ["Python", "Tkinter", "Cybersecurity"],
  },
  {
    number: "03",
    title: "AI Chatbot",
    category: "CodeAlpha Java Internship",
    labelClass: "java",
    description:
      "A Java-based chatbot developed as part of the CodeAlpha Java Programming Internship.",
    tags: ["Java", "OOP", "Chatbot"],
    link: "https://github.com/kavithareddy916/codealpha_tasks",
    linkText: "View GitHub Repository",
  },
  {
    number: "04",
    title: "Stock Trading Platform",
    category: "CodeAlpha Java Internship",
    labelClass: "java",
    description:
      "A Java-based stock trading platform developed as part of the CodeAlpha internship.",
    tags: ["Java", "OOP"],
    link: "https://github.com/kavithareddy916/codealpha_tasks",
    linkText: "View GitHub Repository",
  },
  {
    number: "05",
    title: "Student Grade Tracker",
    category: "CodeAlpha Java Internship",
    labelClass: "java",
    description:
      "A Java application designed to manage and track student grades.",
    tags: ["Java", "OOP"],
    link: "https://github.com/kavithareddy916/codealpha_tasks",
    linkText: "View GitHub Repository",
  },
  {
    number: "06",
    title: "Student AI Chatbot",
    category: "Academic Project",
    labelClass: "academic",
    description:
      "A Python-based academic chatbot designed to assist students with questions and information.",
    tags: ["Python", "AI"],
  },
  {
    number: "07",
    title: "IoT Alcohol & Health Monitoring System",
    category: "Academic Project",
    labelClass: "academic",
    description:
      "An IoT-based system designed to detect alcohol levels and monitor health parameters.",
    tags: ["IoT", "Health Monitoring"],
  },
];

const skills = [
  {
    icon: Code2,
    name: "Python",
    description: "Programming and application development",
    color: "python",
  },
  {
    icon: Coffee,
    name: "Java",
    description: "Object-oriented programming",
    color: "java",
  },
  {
    icon: Database,
    name: "SQL",
    description: "Database and query fundamentals",
    color: "sql",
  },
  {
    icon: ShieldCheck,
    name: "Cybersecurity",
    description: "Web security and VAPT fundamentals",
    color: "security",
  },
  {
    icon: BarChart3,
    name: "Data Science",
    description: "Data analysis and visualization",
    color: "data",
  },
  {
    icon: Globe,
    name: "Web Development",
    description: "HTML, CSS, JavaScript and React",
    color: "web",
  },
];

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .section-label,
      .section-title,
      .section-intro,
      .about-card,
      .skill-card,
      .project-card,
      .publication-card,
      .experience-card,
      .education-card,
      .certificate-card,
      .certificate-footnote,
      .contact-card
    `);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -10px 0px",
      }
    );

    elements.forEach((element, index) => {
  element.classList.add("scroll-reveal");

  if (element.matches("#about .section-label")) {
  element.style.transitionDelay = "0ms";
}
else if (element.matches("#about .section-title")) {
  element.style.transitionDelay = "400ms";
}
else if (element.matches("#about .about-card")) {
  element.style.transitionDelay = "900ms";
}
else if (element.matches("#skills .skill-card")) {
  const skillCards = document.querySelectorAll("#skills .skill-card");
  const skillIndex = Array.from(skillCards).indexOf(element);

  element.style.transitionDelay = `${skillIndex * 250}ms`;
}
else {
  element.style.transitionDelay = `${(index % 3) * 250}ms`;
}

observer.observe(element);
});

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a className="logo" href="#home">
          Kavitha Reddy<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#internships">Experience</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M KAVITHA REDDY</p>

            <h1 className="hero-title">
             <span className="hero-line-one">Building skills.</span>
             <span className="hero-line-two gradient-text">
              Creating solutions.
              </span>
            </h1>

            <h2 className="hero-subtitle">
              Computer Science & Data Science Student
              <br />
              <span className="hero-role">Aspiring Software Engineer</span>
            </h2>

            <p className="hero-description">
              I am a final-year B.Tech student interested in Python
              development, Java programming, data analytics and cybersecurity.
              I enjoy learning new technologies and building practical projects.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary">
                Explore Projects ↗
              </a>
              <a
                href="/Durgempudi%20Kavitha%20Reddy%20Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn secondary"
              >
                View Resume ↗
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/kavithareddy916" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/kavithareddydurgempudi" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="mailto:durgempudikavithareddy@gmail.com">
                Email ↗
              </a>
            </div>
          </div>

          <div className="hero-card glass-card">
  <div className="hero-orb" aria-hidden="true">
    <div className="orb-glow"></div>
    <div className="orb-core"></div>
    <div className="orb-ring orb-ring-one"></div>
    <div className="orb-ring orb-ring-two"></div>
    <div className="orb-ring orb-ring-three"></div>
    <span className="orb-particle particle-one"></span>
    <span className="orb-particle particle-two"></span>
    <span className="orb-particle particle-three"></span>
  </div>

  <div className="hero-monogram">KR</div>
            <p className="card-kicker">GET TO KNOW ME</p>
            <h3>
              Durgempudi
              <br />
              Kavitha Reddy
            </h3>
            <p>Computer Science & Data Science</p>
            <div className="hero-stat">
              <strong>8.65</strong>
              <span>CGPA / 10</span>
            </div>
            <div className="hero-status">
              <span className="status-dot"></span>
              Open to entry-level opportunities
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <p className="section-label">A LITTLE ABOUT ME</p>
          <h2 className="section-title">
  <span className="curious-gradient">Curious mind.</span>{" "}
  <span className="learning-gradient">Practical learning.</span>
</h2>

          <div className="about-card glass-card">
            <p>
              I am a final-year B.Tech student specializing in Computer
              Science and Data Science at Malineni Lakshmaiah Women's
              Engineering College.
            </p>
            <p>
              Through internships and hands-on projects, I have gained
              practical exposure to Java programming, Python development,
              cybersecurity and web application security.
            </p>
            <p>
              I am continuously improving my technical and problem-solving
              skills and looking forward to beginning my career in a role
              where I can learn, contribute and grow.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section alternate-section">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>

          <div className="skills-grid">
            {skills.map((skill) => {
              const SkillIcon = skill.icon;

              return (
                <article
  className={`skill-card glass-card ${skill.color} scroll-reveal`}
  key={skill.name}
  style={{
    transitionDelay: `${skills.indexOf(skill) * 0.2}s`
  }}
>
                  <div className="skill-icon">
                    <SkillIcon size={34} strokeWidth={1.8} />
                  </div>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <p className="section-label">SELECTED WORK</p>
          <h2 className="section-title">
            Projects & <span>Experiments</span>
          </h2>
          <p className="section-intro">
            A selection of academic, internship and personal projects.
          </p>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card glass-card ${
                  project.featured ? "featured-project" : ""
                }`}
                key={project.number}
              >
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span
                    className={`project-category ${project.labelClass}`}
                  >
                    {project.category}
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkText} ↗
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="publication-card glass-card">
            <p className="section-label">CREATOR ACHIEVEMENT</p>
            <h3>Published on Agensi.io</h3>
            <p>
              My Binance Futures Testnet Trading Assistant was published
              as a skill on Agensi.io.
            </p>
            <div className="hero-buttons">
              <a
                className="btn primary"
                href="https://agensi.io/skills/binance-futures-testnet-trading-assistant"
                target="_blank"
                rel="noreferrer"
              >
                View Published Skill ↗
              </a>
              <a
                className="btn secondary"
                href="https://agensi.io/creators/kavitha-reddy-durgempudi"
                target="_blank"
                rel="noreferrer"
              >
                Creator Profile ↗
              </a>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="internships" className="section alternate-section">
          <p className="section-label">PROFESSIONAL EXPOSURE</p>
          <h2 className="section-title">
            Internship <span>Experience</span>
          </h2>

          <div className="experience-list">
            <article className="experience-card glass-card">
              <p className="experience-date">20 JUL 2026 — 20 AUG 2026</p>
              <h3>Java Programming Intern</h3>
              <h4>CodeAlpha · Virtual Internship</h4>
              <p>
                Completed a one-month Java Programming internship,
                developing practical projects and strengthening
                object-oriented programming and problem-solving skills.
              </p>
              <ul>
                <li>Developed an AI Chatbot.</li>
                <li>Created a Stock Trading Platform.</li>
                <li>Built a Student Grade Tracker.</li>
                <li>Received an internship completion certificate and LOR.</li>
              </ul>
              <div className="tags">
                <span>Java</span>
                <span>OOP</span>
                <span>Programming</span>
              </div>
              <div className="document-links">
                <a href="/CodeAlpha-Internship-Certificate.pdf" target="_blank" rel="noreferrer">
                  View Certificate ↗
                </a>
                <a href="/CodeAlpha-LOR.pdf" target="_blank" rel="noreferrer">
                  View LOR ↗
                </a>
              </div>
            </article>

            <article className="experience-card glass-card">
              <p className="experience-date">13 FEB 2026 — 28 JUN 2026</p>
              <h3>Cyber Security Intern</h3>
              <h4>Supraja Technologies · Offline Internship</h4>
              <p>
                Completed a cybersecurity internship focused on Web
                Application Vulnerability Assessment and Penetration
                Testing (VAPT).
              </p>
              <ul>
                <li>Gained practical exposure to web application security assessment.</li>
                <li>Studied web security concepts and vulnerability testing.</li>
                <li>Developed a Python-based Password Security Tool.</li>
                <li>Received an internship completion certificate and LORs.</li>
              </ul>
              <div className="tags">
                <span>Cybersecurity</span>
                <span>Web Security</span>
                <span>VAPT</span>
              </div>
              <div className="document-links">
                <a href="/Supraja-Internship-Certificate.jpeg" target="_blank" rel="noreferrer">
                  View Certificate ↗
                </a>
                <a href="/Supraja-LOR-2.jpeg" target="_blank" rel="noreferrer">
                  View Cybersecurity LOR ↗
                </a>
                <a href="/Supraja-LOR-1.jpeg" target="_blank" rel="noreferrer">
                  View Academic LOR ↗
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <p className="section-label">MY ACADEMIC BACKGROUND</p>
          <h2 className="section-title">
            Education & <span>Learning</span>
          </h2>

          <div className="education-grid">
            <article className="education-card glass-card">
              <p className="education-level">2023 — 2027</p>
              <h3>B.Tech – Computer Science & Data Science</h3>
              <h4>Malineni Lakshmaiah Women's Engineering College</h4>
              <p>CGPA: <strong>8.65 / 10</strong></p>
            </article>

            <article className="education-card glass-card">
              <p className="education-level">2023</p>
              <h3>Intermediate (Class XII)</h3>
              <h4>Sri Chaitanya Junior College · BIEAP</h4>
              <p>Percentage: <strong>86%</strong></p>
            </article>

            <article className="education-card glass-card">
              <p className="education-level">2021</p>
              <h3>SSC (Class X)</h3>
              <h4>Z.P. High School</h4>
              <p>CGPA: <strong>8.30 / 10</strong></p>
            </article>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section alternate-section">
          <p className="section-label">CONTINUOUS LEARNING</p>
          <h2 className="section-title">
            Certifications & <span>Recognition</span>
          </h2>

          <div className="certificate-grid">
            <article className="certificate-card glass-card">
              <span className="certificate-mark">01</span>
              <h3>Python Programming Associate</h3>
              <p>insiderOne University · December 2026</p>
              <small>Certificate ID: IO-PYA-8VW9WPQ4</small>
              <p className="certificate-note">
                Mandi Price Report project assessment: 100/100.
              </p>
            </article>

            <article className="certificate-card glass-card">
              <span className="certificate-mark">02</span>
              <h3>Artificial Intelligence</h3>
              <p>Infosys Springboard · March 2026</p>
            </article>

            <article className="certificate-card glass-card">
              <span className="certificate-mark">03</span>
              <h3>Python Clean Coding</h3>
              <p>Infosys Springboard · March 2026</p>
            </article>

            <article className="certificate-card glass-card">
              <span className="certificate-mark">04</span>
              <h3>Data Analysis with Python</h3>
              <p>Infosys Springboard · March 2026</p>
            </article>

            <article className="certificate-card glass-card">
              <span className="certificate-mark">05</span>
              <h3>Human Computer Interaction</h3>
              <p>NPTEL · IIT Guwahati · 2026</p>
            </article>
          </div>

          <p className="certificate-footnote">
            Internship certificates and recommendation letters are available
            in the Experience section.
          </p>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
          <p className="section-label">LET'S CONNECT</p>
          <h2 className="section-title">
            Have an opportunity? <span>Let's talk.</span>
          </h2>
          <p className="section-intro">
            I am open to suitable internships and entry-level opportunities
            where I can learn, contribute and grow.
          </p>

          <div className="contact-card glass-card">
            <a
              className="contact-item"
              href="mailto:durgempudikavithareddy@gmail.com"
            >
              <span className="contact-icon email-icon">
                <Mail size={22} />
              </span>
              <span>
                <small>Email Me</small>
                durgempudikavithareddy@gmail.com
              </span>
              <ExternalLink size={16} />
            </a>

            <a className="contact-item" href="tel:+918125045635">
              <span className="contact-icon phone-icon">
                <Phone size={22} />
              </span>
              <span>
                <small>Call Me</small>
                +91 8125045635
              </span>
              <ExternalLink size={16} />
            </a>

            <div className="contact-item">
              <span className="contact-icon location-icon">
                <MapPin size={22} />
              </span>
              <span>
                <small>Location</small>
                Andhra Pradesh, India
              </span>
            </div>

            <div className="contact-links">
              <a href="https://www.linkedin.com/in/kavithareddydurgempudi" target="_blank" rel="noreferrer">
                <span className="social-letter">in</span> LinkedIn
              </a>

              <a href="https://github.com/kavithareddy916" target="_blank" rel="noreferrer">
                <GitBranch size={19} /> GitHub
              </a>

              <a href="https://agensi.io/creators/kavitha-reddy-durgempudi" target="_blank" rel="noreferrer">
                <ExternalLink size={19} /> Agensi
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Durgempudi Kavitha Reddy</p>
        <p>Designed with care · React & Vite</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;

