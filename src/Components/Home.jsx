import { useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import profileImage from "../assets/abhi.webp";
import { projects } from "../data/projects";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={reveal}
      transition={{ delay }}
    >
      {children}
    </Motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

const skillGroups = [
  {
    title: "Java & backend",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "JWT",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Data & tools",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "H2",
      "Git",
      "GitHub",
      "Maven",
      "Postman",
      "Docker",
      "Apache Kafka",
    ],
  },
];

const experience = [
  {
    role: "Technical Associate Intern",
    company: "Techiolaza Innovations",
    period: "Full-stack development",
    description:
      "Contribute to application and website development across Java, Spring Boot, React, Node.js, MongoDB, and SQL. Build and integrate REST APIs, authentication flows, UI components, and database functionality; test workflows and debug issues across the stack.",
    tags: ["Java", "Spring Boot", "React", "REST APIs"],
  },
  {
    role: "Full Stack Web Developer",
    company: "Quastech Pvt. Ltd.",
    period: "December 2024 — January 2026",
    description:
      "Developed responsive interfaces with HTML, CSS, JavaScript, Tailwind CSS, and Angular. Practised backend development and REST API integration with Java, Spring Boot, Hibernate, and SQL, while creating reusable components and debugging across application layers.",
    tags: ["Angular", "Spring Boot", "Hibernate", "SQL"],
  },
];

const education = [
  {
    degree: "Bachelor of Computer Engineering",
    school: "Alamuri Ratanamala Institute of Engineering and Technology",
    location: "Maharashtra",
    period: "2020 — 2025",
  },
  {
    degree: "Higher Secondary School",
    school: "Saraswati Vidyalaya, Vasind",
    location: "",
    period: "2018 — 2020",
  },
];

function ProjectCard({ project, index, activeProject, setActiveProject }) {
  const isExpanded = activeProject === project.number;

  return (
    <Reveal delay={index * 0.08}>
      <article className={`project-card project-card--${project.kind}`}>
        <div className="project-card-top">
          <span className="project-number">{project.number}</span>
          <a
            className="project-github"
            href={project.repository}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <FiGithub aria-hidden="true" />
            <span>GitHub</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="project-visual" aria-hidden="true">
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-card-content">
          <p className="project-subtitle">{project.subtitle}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-tags">
            {project.tech.map((technology) => (
              <span className="skill-tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>
          <button
            className="details-toggle"
            type="button"
            aria-expanded={isExpanded}
            onClick={() =>
              setActiveProject(isExpanded ? null : project.number)
            }
          >
            {isExpanded ? "Close project notes" : "View project details"}
            <FiArrowRight
              className={isExpanded ? "details-arrow is-open" : "details-arrow"}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence initial={false}>
            {isExpanded && (
              <Motion.p
                className="project-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {project.details}
              </Motion.p>
            )}
          </AnimatePresence>
        </div>
      </article>
    </Reveal>
  );
}

function Home() {
  const [activeProject, setActiveProject] = useState(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const glowY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const portraitPointerX = useMotionValue(0);
  const portraitPointerY = useMotionValue(0);
  const portraitRotateX = useSpring(portraitPointerY, {
    stiffness: 120,
    damping: 22,
  });
  const portraitRotateY = useSpring(portraitPointerX, {
    stiffness: 120,
    damping: 22,
  });
  const portraitPointerOffset = useMotionValue(0);
  const portraitOffsetX = useSpring(portraitPointerOffset, {
    stiffness: 100,
    damping: 20,
  });
  const portraitScale = useSpring(1, { stiffness: 120, damping: 22 });

  const tiltPortrait = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width;
    const pointerY = (event.clientY - bounds.top) / bounds.height;

    portraitPointerX.set((pointerY - 0.5) * -6);
    portraitPointerY.set((pointerX - 0.5) * 6);
    portraitPointerOffset.set((pointerX - 0.5) * 10);
    portraitScale.set(1.035);
  };

  const resetPortraitTilt = () => {
    portraitPointerX.set(0);
    portraitPointerY.set(0);
    portraitPointerOffset.set(0);
    portraitScale.set(1);
  };

  const moveGlow = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    pointerX.set((event.clientX - window.innerWidth / 2) * 0.035);
    pointerY.set((event.clientY - window.innerHeight / 2) * 0.035);
  };

  return (
    <main>
      <section
        className="hero section-shell"
        id="home"
        onPointerMove={moveGlow}
      >
        <Motion.div
          className="hero-glow"
          style={{ x: glowX, y: glowY }}
          aria-hidden="true"
        />
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              <span className="hero-line">
                <Motion.span
                  initial={reduceMotion ? false : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  ABHIJEET
                </Motion.span>
              </span>
              <span className="hero-line hero-line-accent">
                <Motion.span
                  initial={reduceMotion ? false : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  BHANGARE<span className="hero-period">.</span>
                </Motion.span>
              </span>
            </h1>
            <Motion.p
              className="hero-statement"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
            >
              I build scalable backend systems
              <br className="desktop-break" /> and elegant full-stack
              applications.
            </Motion.p>
            <Motion.div
              className="hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a className="button button-primary" href="#projects">
                Explore my work <FiArrowRight aria-hidden="true" />
              </a>
              <a
                className="button button-secondary"
                href="/resume.pdf"
                download="Abhijeet-Bhangare-Resume.pdf"
              >
                <FiArrowUpRight aria-hidden="true" />
                Download résumé
              </a>
            </Motion.div>
            <Motion.div
              className="hero-socials"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.65 }}
            >
              <a
                href="https://github.com/BhangareAbhijeet"
                target="_blank"
                rel="noreferrer"
                aria-label="Abhijeet on GitHub"
              >
                <FiGithub aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/abhijeet-bhangare"
                target="_blank"
                rel="noreferrer"
                aria-label="Abhijeet on LinkedIn"
              >
                <FiLinkedin aria-hidden="true" />
              </a>
              <span className="social-divider" />
              <a href="mailto:bhangare1044@gmail.com">
                bhangare1044@gmail.com
              </a>
            </Motion.div>
          </div>

          <Motion.div
            className="hero-art"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Motion.div
              className="portrait-float"
              animate={{ x: reduceMotion ? 0 : [0, 5, 0, -5, 0] }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 7, ease: "easeInOut", repeat: Infinity }
              }
            >
              <Motion.div
                className="portrait-pointer"
                onPointerMove={tiltPortrait}
                onPointerLeave={resetPortraitTilt}
                style={{
                  x: portraitOffsetX,
                  rotateX: portraitRotateX,
                  rotateY: portraitRotateY,
                  scale: portraitScale,
                  transformPerspective: 900,
                }}
              >
                <div className="portrait-frame">
                  <img
                    className="portrait"
                    src={profileImage}
                    alt="Abhijeet Bhangare"
                    fetchPriority="high"
                  />
                </div>
              </Motion.div>
            </Motion.div>
          </Motion.div>
        </div>
        <a className="scroll-cue" href="#about">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
        </a>
      </section>

      <section className="intro-band" aria-label="Introduction">
        <Reveal className="intro-band-inner">
          <p>
            I care about how software <span>works</span> — and how it{" "}
            <span>feels</span>.
          </p>
          <span className="intro-mark">✳</span>
        </Reveal>
      </section>

      <section className="section-shell about-section" id="about">
        <div className="about-layout">
          <div className="about-main">
            <SectionHeading
              eyebrow="A LITTLE ABOUT ME"
              title={
                <>
                  Practical engineering.
                  <br />
                  <span className="text-accent">Thoughtful by nature.</span>
                </>
              }
            />
            <Reveal>
              <p className="about-copy">
                I’m a Java Full Stack Developer who enjoys bringing ideas to
                life across the whole stack — from well-structured Spring
                services and secure APIs to clear, responsive user interfaces.
                I value the details that make an application reliable:
                validation, readable architecture, and data that stays
                consistent.
              </p>
              <p className="about-copy about-copy-muted">
                My recent work spans application security, relational
                databases, and payment workflows. I’m currently seeking a
                Java Developer or Java Full Stack Developer role.
              </p>
            </Reveal>
          </div>
          <Reveal className="about-aside">
            <div className="aside-rule" />
            <p className="aside-label">THE WAY I WORK</p>
            <div className="principle">
              <span>01</span>
              <div>
                <h3>Start with structure</h3>
                <p>Clear layers. Deliberate boundaries. Maintainable code.</p>
              </div>
            </div>
            <div className="principle">
              <span>02</span>
              <div>
                <h3>Build for real people</h3>
                <p>Secure workflows and interfaces that feel considered.</p>
              </div>
            </div>
            <div className="principle">
              <span>03</span>
              <div>
                <h3>Follow through</h3>
                <p>Test, troubleshoot, and refine across the full stack.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-shell skills-inner">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title={
              <>
                Tools for <span className="text-accent">the whole stack.</span>
              </>
            }
            description="A practical set of technologies for building reliable, end-to-end applications."
          />
          <div className="skill-groups">
            {skillGroups.map((group, index) => (
              <Reveal className="skill-group" key={group.title} delay={index * 0.08}>
                <div className="skill-group-heading">
                  <span className="skill-group-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="skill-footnote">
            <FiCheck aria-hidden="true" />
            Also familiar with Node.js, Express.js, Socket.IO, Python,
            microservices concepts, and responsive web design.
          </Reveal>
        </div>
      </section>

      <section className="section-shell experience-section" id="experience">
        <SectionHeading
          eyebrow="WHERE I’VE BEEN LEARNING"
          title={
            <>
              Experience<span className="text-accent"> & growth.</span>
            </>
          }
          description="Hands-on work across frontend, backend, and the space between."
        />
        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal className="timeline-item" key={item.company} delay={index * 0.1}>
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-content">
                <p className="timeline-company">{item.company}</p>
                <h3>{item.role}</h3>
                <p className="timeline-description">{item.description}</p>
                <div className="project-tags">
                  {item.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-shell">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title={
              <>
                Built to solve.
                <br />
                <span className="text-accent">Made to last.</span>
              </>
            }
            description="A few projects that reflect how I think about application architecture, security, and reliable systems."
          />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={index}
                activeProject={activeProject}
                setActiveProject={setActiveProject}
              />
            ))}
          </div>
          <div className="projects-more">
            <Link className="button button-secondary" to="/allproject">
              More projects <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell education-section" id="education">
        <div className="education-layout">
          <SectionHeading
            eyebrow="FOUNDATIONS"
            title={
              <>
                Education<span className="text-accent">.</span>
              </>
            }
            description="The academic foundation behind my engineering practice."
          />
          <div className="education-list">
            {education.map((item, index) => (
              <Reveal className="education-item" key={item.degree} delay={index * 0.08}>
                <span className="education-period">{item.period}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                  {item.location && <span>{item.location}</span>}
                </div>
                <FiArrowUpRight aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <Reveal className="contact-copy">
            <p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p>
            <h2>
              Let’s make
              <br />
              something <span>matter.</span>
            </h2>
            <a
              className="button button-light"
              href="mailto:bhangare1044@gmail.com?subject=Let%27s%20connect"
            >
              Start a conversation <FiArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="contact-details">
            <a href="mailto:bhangare1044@gmail.com">
              <FiMail aria-hidden="true" />
              bhangare1044@gmail.com
              <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
            </a>
            <a href="tel:+917249044839">
              <FiPhone aria-hidden="true" />
              +91 72490 44839
              <span className="contact-phone">Maharashtra, India</span>
            </a>
            <a
              href="https://linkedin.com/in/abhijeet-bhangare"
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin aria-hidden="true" />
              Connect on LinkedIn
              <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default Home;
