
import { useState, useRef } from "react";
import "./App.css";

import ContactForm from "./components/ContactForm";
import ProjectGallery from "./components/ProjectGallery";
import AdminDashboard from "./admin/AdminDashboard";

const doors = [
  {
    number: "01",
    title: "ABOUT ME",
    heading: "A little about me.",
    description:
      "I'm Keerthana, a Computer Science student who loves exploring technology, building creative ideas and turning imagination into reality.",
    details: [
      "Computer Science Student",
      "Creative Thinker",
      "Curious Learner"
    ],
  },
  {
    number: "02",
    title: "MY SKILLS",
    heading: "Things I love working with.",
    description:
      "My technical toolkit includes programming, web development and creative problem-solving.",
    details: [
      "Java",
      "Python",
      "HTML & CSS",
      "JavaScript",
      "React",
      "SQL"
    ],
  },
  {
    number: "03",
    title: "MY PROJECTS",
    heading: "Ideas turned into reality.",
    description:
      "A collection of projects where I experiment, learn and build solutions.",
    details: [],
  },
  {
    number: "04",
    title: "EXPERIENCE",
    heading: "Where I've contributed.",
    description:
      "My experiences in college activities, technical events, volunteering and collaborative projects.",
    details: [
      "Ecovex Club - Treasurer",
      "Hackathon Volunteer",
      "Training & Placement Events"
    ],
  },
  {
    number: "05",
    title: "MY JOURNEY",
    heading: "Every step matters.",
    description:
      "My journey as a Computer Science student, continuously learning new technologies and discovering what I can create.",
    details: [
      "Learning",
      "Building",
      "Experimenting",
      "Growing"
    ],
  },
  {
    number: "06",
    title: "CONTACT",
    heading: "Let's create something.",
    description:
      "Have an interesting idea or opportunity? I'd love to connect and collaborate.",
    details: [],
  },
];

const themes = [
  { id: "lavender", name: "Light Lavender" },
  { id: "rose", name: "Rose Blush" },
  { id: "plum", name: "Plum Dream" },
];

function App() {
  const [theme, setTheme] = useState("light");
  const [colorTheme, setColorTheme] = useState("lavender");
  const [openingDoor, setOpeningDoor] = useState(null);
  const [openedDoor, setOpenedDoor] = useState(null);
  const [pullDistance, setPullDistance] = useState(0);

  const dragStart = useRef(0);
  const pullDistanceRef = useRef(0);
  const isDragging = useRef(false);

  const handleDoorClick = (index) => {
    if (openingDoor !== null || openedDoor !== null) return;
    setOpeningDoor(index);
  };

  const handleDoorAnimationEnd = (event, index) => {
    if (
      event.propertyName === "transform" &&
      event.target === event.currentTarget &&
      openingDoor === index
    ) {
      setOpenedDoor(index);
    }
  };

  const closeDoor = () => {
    setOpenedDoor(null);
    setOpeningDoor(null);
  };

  const handlePullStart = (event) => {
    event.preventDefault();

    isDragging.current = true;
    dragStart.current = event.clientY;
    pullDistanceRef.current = 0;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePullMove = (event) => {
    if (!isDragging.current) return;

    const distance = Math.max(
      0,
      Math.min(110, event.clientY - dragStart.current)
    );

    pullDistanceRef.current = distance;
    setPullDistance(distance);
  };

  const handlePullEnd = () => {
    if (!isDragging.current) return;

    isDragging.current = false;

    if (pullDistanceRef.current >= 75) {
      setTheme((current) =>
        current === "dark" ? "light" : "dark"
      );
    }

    pullDistanceRef.current = 0;
    setPullDistance(0);
  };

  // Open the admin dashboard at /admin
  if (window.location.pathname === "/admin") {
    return <AdminDashboard />;
  }

  return (
    <main className={`portfolio ${theme} ${colorTheme}`}>
      <header className="topbar">
        <div className="brand">K.</div>

        <div className="top-label">
          A LITTLE WORLD CALLED MINE
        </div>

        <div className="top-controls">
          <label htmlFor="color-theme">THEME</label>

          <select
            id="color-theme"
            value={colorTheme}
            onChange={(event) =>
              setColorTheme(event.target.value)
            }
            aria-label="Choose colour theme"
          >
            {themes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="top-number">
          PORTFOLIO — 2026
        </div>
      </header>

      <div className="corner-switch">
        <p className="switch-title">
          A change of perspective?
        </p>

        <button
          type="button"
          className="switch-area"
          onPointerDown={handlePullStart}
          onPointerMove={handlePullMove}
          onPointerUp={handlePullEnd}
          onPointerCancel={handlePullEnd}
          style={{
            "--pull-distance": `${pullDistance}px`
          }}
          aria-label="Pull down to change theme"
          title="Grab and pull down"
        >
          <span className="cord"></span>

          <span className="switch">
            <span className="switch-dot"></span>
          </span>
        </button>

        <p className="switch-hint">
          GRAB AND PULL DOWN
        </p>

        <p className="theme-caption">
          {theme === "dark" ? "DARK MODE" : "LIGHT MODE"}
        </p>
      </div>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            WELCOME TO MY LITTLE WORLD
          </div>

          <h1>
            Hello,
            <br />
            I'm <i>Keerthana.</i>
          </h1>

          <h2>
            Computer Science Student · Developer · Dreamer
          </h2>

          <p className="bio">
            I love creating things that bring ideas to life.
            From writing code to exploring new technologies,
            I'm always curious to learn, experiment and build
            something meaningful.
          </p>

          <div className="hero-tags">
            <span>CREATIVE THINKER</span>
            <span>TECH ENTHUSIAST</span>
            <span>ALWAYS LEARNING</span>
          </div>

          <p className="explore-text">
            SCROLL DOWN AND EXPLORE MY WORLD ↓
          </p>
        </div>

        <div className="portrait-area">
          <div className="portrait-frame">
            <img
              src="/me.jpeg"
              alt="Keerthana"
              className="portrait-photo"
            />
          </div>

          <p className="portrait-note">
            A LITTLE SPACE FOR MY STORY
          </p>
        </div>
      </section>

      <section className="door-section" id="doors">
        <div className="eyebrow">
          BEHIND EVERY DOOR IS A STORY
        </div>

        <h2>
          Choose a <i>door.</i>
        </h2>

        <p className="door-description">
          Six doors. Six stories. Take a look around.
        </p>

        <div className="doors">
          {doors.map((door, index) => (
            <div className="door-container" key={door.number}>
              <div className="door-frame">
                <div className="doorway">
                  <span className="doorway-light">✦</span>
                  <span className="doorway-text">
                    {door.title}
                  </span>
                </div>

                <button
                  type="button"
                  className={`door-leaf ${
                    openingDoor === index ? "opening" : ""
                  }`}
                  onClick={() => handleDoorClick(index)}
                  onTransitionEnd={(event) =>
                    handleDoorAnimationEnd(event, index)
                  }
                  disabled={
                    openingDoor !== null ||
                    openedDoor !== null
                  }
                  aria-label={`Open ${door.title} door`}
                >
                  <span className="door-number">
                    {door.number}
                  </span>

                  <span className="door-title">
                    {door.title}
                  </span>

                  <span className="door-handle"></span>

                  <span className="door-open">
                    OPEN DOOR ↗
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="bottom-note">
          EVERY DOOR OPENS TO A DIFFERENT PART OF ME.
        </p>
      </section>

      {openedDoor !== null && (
        <div className="modal" onClick={closeDoor}>
          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-number">
              CHAPTER {doors[openedDoor].number}
            </div>

            <h2>{doors[openedDoor].heading}</h2>

            <p>{doors[openedDoor].description}</p>

            {openedDoor === 2 ? (
              <ProjectGallery />
            ) : openedDoor === 5 ? (
              <ContactForm />
            ) : (
              <div className="modal-details">
                {doors[openedDoor].details.map(
                  (detail, index) => (
                    <span key={index}>{detail}</span>
                  )
                )}
              </div>
            )}

            <button
              type="button"
              onClick={closeDoor}
            >
              CLOSE AND RETURN ↗
            </button>
          </div>
        </div>
      )}

      <footer>
        <span>DESIGNED WITH CURIOSITY</span>
        <span>KEERTHANA © 2026</span>
      </footer>
    </main>
  );
}

export default App;
