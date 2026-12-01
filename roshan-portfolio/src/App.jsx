import "./App.css";
import profilePhoto from "./assets/roshan-profile.png";
import { useEffect, useRef, useState } from "react";

// REUSABLE SCROLL REVEAL HOOK
function useReveal() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return sectionRef;
}

function App() {
  const [activeSection, setActiveSection] = useState("work");

  // REVEAL REFERENCES
  const projectsRef = useReveal();
  const aboutRef = useReveal();
  const contactRef = useReveal();

  // ACTIVE NAVBAR SECTION TRACKING
  useEffect(() => {
    const sections = [
      { id: "work", element: projectsRef.current },
      { id: "about", element: aboutRef.current },
      { id: "contact", element: contactRef.current },
    ];

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 150;
      let currentSection = "work";

      sections.forEach(({ id, element }) => {
        if (!element) return;

        const sectionTop =
          element.getBoundingClientRect().top + window.scrollY;

        if (sectionTop <= scrollPosition) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [projectsRef, aboutRef, contactRef]);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="logo">
          RH<span>.</span>
        </a>

        <div className="nav-links">
          <a
            href="#work"
            className={activeSection === "work" ? "active" : ""}
          >
            Work
          </a>

          <a
            href="#about"
            className={activeSection === "about" ? "active" : ""}
          >
            About
          </a>

          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
          >
            Contact
          </a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO SECTION */}
      <main className="hero">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Designing
            <br />
            <span>digital</span> experiences.
          </h1>

          <p className="hero-description">
            I'm Roshan — a designer and developer creating
            meaningful digital experiences through thoughtful
            design and technology.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-button">
              Explore my work <span>↗</span>
            </a>

            <a href="#about" className="text-button">
              More about me →
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-links">
            <a
              href="https://share.google/i0sKLOB18Ct6nVWJr"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/roshan-hinge-09bb94280/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* RIGHT CONTENT: PORTRAIT */}
        <div className="hero-visual">
          <div className="portrait-frame">
            <img
              src={profilePhoto}
              alt="Roshan - Portfolio Profile"
              className="profile-photo"
            />

            <div className="photo-caption">
              <span>ROSHAN</span>
              <span>DESIGNER & DEVELOPER</span>
            </div>
          </div>

          <div className="floating-tag">
            <span>✳</span> Design meets code
          </div>
        </div>
      </main>

      {/* SELECTED WORK / PROJECTS */}
      <section
        className="projects-section reveal-section"
        id="work"
        ref={projectsRef}
      >
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">
              A FEW THINGS I'VE CREATED
            </p>

            <h2>
              Selected <span>work.</span>
            </h2>
          </div>

          <p className="section-description">
            A collection of projects where creativity meets
            thoughtful execution.
          </p>
        </div>

        <div className="projects-grid">
          {/* PROJECT 01 */}
          <article className="project-card project-reveal">
            <div className="project-preview preview-one">
              <span className="project-number">01 / 03</span>

              <div className="preview-content">
                <span className="preview-label">
                  DIGITAL EXPERIENCE
                </span>

                <h3>
                  Creative
                  <br />
                  Portfolio
                </h3>

                <div className="preview-line"></div>
              </div>

              <span className="preview-mark">RH.</span>
            </div>

            <div className="project-info">
              <div>
                <h3>Personal Portfolio</h3>
                <p>
                  A personal space for creativity and expression.
                </p>
              </div>

              <span className="project-arrow">↗</span>
            </div>

            <div className="project-tags">
              <span>UI / UX</span>
              <span>React</span>
              <span>Web Design</span>
            </div>
          </article>

          {/* PROJECT 02 */}
          <article className="project-card project-reveal">
            <div className="project-preview preview-two">
              <span className="project-number">02 / 03</span>

              <div className="preview-content">
                <span className="preview-label">
                  WEB APPLICATION
                </span>

                <h3>
                  Smart
                  <br />
                  Solutions
                </h3>

                <div className="preview-line"></div>
              </div>

              <span className="preview-mark">✳</span>
            </div>

            <div className="project-info">
              <div>
                <h3>Web Application</h3>
                <p>
                  A functional experience built around users.
                </p>
              </div>

              <span className="project-arrow">↗</span>
            </div>

            <div className="project-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>Development</span>
            </div>
          </article>

          {/* PROJECT 03 */}
          <article className="project-card project-reveal">
            <div className="project-preview preview-three">
              <span className="project-number">03 / 03</span>

              <div className="preview-content">
                <span className="preview-label">
                  INTERFACE DESIGN
                </span>

                <h3>
                  Beyond
                  <br />
                  The Screen
                </h3>

                <div className="preview-line"></div>
              </div>

              <span className="preview-mark">↗</span>
            </div>

            <div className="project-info">
              <div>
                <h3>UI Design Concept</h3>
                <p>
                  A modern interface focused on clarity.
                </p>
              </div>

              <span className="project-arrow">↗</span>
            </div>

            <div className="project-tags">
              <span>Figma</span>
              <span>Prototyping</span>
              <span>Visual Design</span>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="about-section reveal-section"
        id="about"
        ref={aboutRef}
      >
        <div className="about-heading">
          <p className="section-eyebrow">A LITTLE ABOUT ME</p>

          <h2>
            Turning ideas into
            <br />
            <span>digital experiences.</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-intro">
            <p className="about-highlight">
              I'm Roshan, a designer and developer passionate
              about creating meaningful digital experiences.
            </p>

            <p>
              I enjoy exploring the connection between design
              and technology — transforming ideas into
              interfaces that feel intuitive, look refined,
              and work beautifully.
            </p>

            <p>
              My approach combines creative thinking,
              attention to detail, and a continuous desire
              to learn and improve.
            </p>
          </div>

          <div className="about-skills">
            <p className="skills-label">WHAT I WORK WITH</p>

            <div className="skills-list">
              <span>UI / UX Design</span>
              <span>Figma</span>
              <span>React</span>
              <span>Adobe Premiere Pro</span>
              <span>Adobe Photoshop</span>
              <span>Prototyping</span>
              <span>Creative Development</span>
            </div>

            <div className="about-note">
              <span className="note-icon">✳</span>

              <p>
                Always curious. Always creating.
                <br />
                Always looking for the next challenge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        className="contact-section reveal-section"
        id="contact"
        ref={contactRef}
      >
        <p className="section-eyebrow">
          HAVE A PROJECT IN MIND?
        </p>

        <h2>
          Let's create
          <br />
          something <span>great.</span>
        </h2>

        <p className="contact-description">
          I'm always open to discussing new projects,
          creative ideas, and opportunities to be part
          of something meaningful.
        </p>

        <a
          href="mailto:your.email@example.com"
          className="contact-button"
        >
          Get in touch <span>↗</span>
        </a>

        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/roshan-hinge-09bb94280/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://share.google/i0sKLOB18Ct6nVWJr"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="portfolio-footer">
        <a href="#" className="footer-logo">
          RH<span>.</span>
        </a>

        <p>Designed & built by Roshan</p>

        <p>
          © {new Date().getFullYear()} Roshan. All rights reserved.
        </p>
      </footer>

      {/* BOTTOM STRIP */}
      <section className="bottom-strip">
        <span>SELECTED WORK</span>
        <span>UI / UX DESIGN</span>
        <span>WEB DEVELOPMENT</span>
        <span>CREATIVE THINKING</span>
      </section>
    </div>
  );
}

export default App;