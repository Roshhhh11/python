
import "./App.css";
import profilePhoto from "./assets/roshan-profile.png";
import { useEffect, useRef, useState } from "react";

// ======================================
// REUSABLE SCROLL REVEAL HOOK
// ======================================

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

// ======================================
// MAIN APP
// ======================================

function App() {
  const [activeSection, setActiveSection] = useState("work");

  // Cursor glow position
  const [cursorPosition, setCursorPosition] = useState({
    x: -500,
    y: -500,
  });

  // Scroll reveal references
  const projectsRef = useReveal();
  const aboutRef = useReveal();
  const contactRef = useReveal();

  // ======================================
  // CURSOR GLOW
  // ======================================

  useEffect(() => {
    const handleMouseMove = (event) => {
      setCursorPosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // ======================================
  // ACTIVE NAVBAR LINK
  // ======================================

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
        if (element && element.offsetTop <= scrollPosition) {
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
  }, []);

  // ======================================
  // JSX
  // ======================================

  return (
    <div className="portfolio">
      {/* CURSOR GLOW */}
      <div
        className="cursor-glow"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
        }}
      />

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
          <a
            className="project-card project-reveal"
            href="#contact"
            aria-label="Personal Portfolio project - contact Roshan"
          >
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
          </a>

          {/* PROJECT 02 */}
          <a
            className="project-card project-reveal"
            href="#contact"
            aria-label="Web Application project - contact Roshan"
          >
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
          </a>

          {/* PROJECT 03 */}
          <a
            className="project-card project-reveal"
            href="#contact"
            aria-label="UI Design Concept project - contact Roshan"
          >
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
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
<section
  className="about-section reveal-section"
  id="about"
  ref={aboutRef}
>
  {/* ABOUT HEADER */}
  <div className="about-header">
    <div className="about-heading">
      <p className="section-eyebrow">A LITTLE ABOUT ME</p>

      <h2>
        Design with
        <br />
        <span>purpose.</span>
      </h2>
    </div>

    <div className="about-header-text">
      <span className="about-label">WHO I AM</span>

      <p>
        I'm Roshan — a designer and developer who enjoys
        turning ideas into thoughtful digital experiences.
      </p>
    </div>
  </div>

  {/* ABOUT CONTENT */}
  <div className="about-content">
    {/* LEFT: PERSONAL STORY */}
    <div className="about-intro">
      <p className="about-highlight">
        I believe great design isn't just about how
        something looks. It's about how it feels,
        works, and connects with people.
      </p>

      <p>
        I enjoy exploring the space between creativity
        and technology — building interfaces that are
        visually refined, intuitive, and meaningful.
      </p>

      <p>
        From shaping an idea in Figma to bringing it
        to life on the web, I love every part of the
        creative process.
      </p>

      <div className="about-note">
        <span className="note-icon">✳</span>

        <p>
          Always curious.
          <br />
          Always creating.
        </p>
      </div>
    </div>

    {/* RIGHT: SKILLS */}
    <div className="about-toolkit">
      <div className="toolkit-heading">
        <span className="about-label">MY CREATIVE TOOLKIT</span>
        <span className="toolkit-number">01 — 03</span>
      </div>

      <div className="toolkit-group">
        <span className="toolkit-category">01 / DESIGN</span>

        <div className="skills-list">
          <span>UI / UX Design</span>
          <span>Figma</span>
          <span>Prototyping</span>
          <span>Visual Design</span>
        </div>
      </div>

      <div className="toolkit-group">
        <span className="toolkit-category">02 / DEVELOPMENT</span>

        <div className="skills-list">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML & CSS</span>
          <span>Responsive Design</span>
        </div>
      </div>

      <div className="toolkit-group">
        <span className="toolkit-category">03 / CREATIVE</span>

        <div className="skills-list">
          <span>Photoshop</span>
          <span>Premiere Pro</span>
          <span>Creative Thinking</span>
        </div>
      </div>
    </div>
  </div>
</section>

      
<section
  className="contact-section reveal-section"
  id="contact"
  ref={contactRef}
>
  <div className="contact-container">

    <div className="contact-header">
      <span className="section-label">
        CONTACT
      </span>

      <h2>
        Let's create something
        <br />
        <span>meaningful together.</span>
      </h2>

      <p>
        Have a project in mind, a collaboration idea,
        or just want to say hello? My inbox is always open.
      </p>
    </div>

    <div className="contact-layout">

      {/* LEFT SIDE */}
      <div className="contact-info">

        <a
          href="mailto:roshhan1121@gmail.com"
          className="contact-card"
        >
          <div className="contact-card-icon">
            <span>↗</span>
          </div>

          <div className="contact-card-content">
            <span className="contact-card-label">
              EMAIL
            </span>

            <h3>Let's talk directly</h3>

            <p>
              Send me an email
            </p>
          </div>

          <span className="contact-card-arrow">
            ↗
          </span>
        </a>

        <a
          href="https://www.linkedin.com/in/roshan-hinge-09bb94280/"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <div className="contact-card-icon">
            <span>in</span>
          </div>

          <div className="contact-card-content">
            <span className="contact-card-label">
              LINKEDIN
            </span>

            <h3>Let's connect</h3>

            <p>
              Connect professionally
            </p>
          </div>

          <span className="contact-card-arrow">
            ↗
          </span>
        </a>

        <div className="contact-availability">
          <span className="availability-dot"></span>

          <div>
            <strong>Open to opportunities</strong>
            <p>Available for creative collaborations</p>
          </div>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="contact-form-card">

        <div className="form-heading">
          <span className="form-number">01 / SAY HELLO</span>

          <h3>Send a message</h3>

          <p>
            Tell me a little about what you're looking for.
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();

            const formData = new FormData(event.currentTarget);

            const name = formData.get("name");
            const email = formData.get("email");
            const message = formData.get("message");

            const subject = encodeURIComponent(
              `Portfolio enquiry from ${name}`
            );

            const body = encodeURIComponent(
              `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            window.location.href =
              `mailto:roshhan1121@gmail.com?subject=${subject}&body=${body}`;
          }}
        >

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact-name">
                ROSHAN HINGE
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">
                roshhan1121@gmail.com
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">
              Let's Connect and Collaborate....
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell me about your idea..."
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
          >
            <span>Send Message</span>
            <span className="submit-arrow">↗</span>
          </button>

          <p className="form-note">
            This will open your email application with the
            message ready to send.
          </p>

        </form>
      </div>

    </div>

    <div className="contact-bottom-line">
      <span>GOOD IDEAS START WITH A CONVERSATION.</span>
      <span>LET'S MAKE IT HAPPEN ↗</span>
    </div>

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
