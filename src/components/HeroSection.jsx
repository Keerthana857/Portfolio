import { useRef, useState } from "react";

export default function HeroSection({
  heroRef,
  atmosphere,
  onToggleAtmosphere,
  onNavigate,
}) {
  const [pullDistance, setPullDistance] = useState(0);
  const dragStartY = useRef(0);
  const pullDistanceRef = useRef(0);
  const isDragging = useRef(false);

  const handlePullStart = (event) => {
    event.preventDefault();
    isDragging.current = true;
    dragStartY.current = event.clientY;
    pullDistanceRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePullMove = (event) => {
    if (!isDragging.current) return;
    const distance = Math.max(0, Math.min(92, event.clientY - dragStartY.current));
    pullDistanceRef.current = distance;
    setPullDistance(distance);
  };

  const handlePullEnd = () => {
    if (!isDragging.current) return;
    isDragging.current = false;

    // Toggle atmosphere either on deliberate pull (>= 42px) or quick tap/click (<= 6px)
    if (pullDistanceRef.current >= 42 || pullDistanceRef.current <= 6) {
      onToggleAtmosphere();
    }

    pullDistanceRef.current = 0;
    setPullDistance(0);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggleAtmosphere();
    }
  };

  return (
    <section
      className={`hero ${atmosphere === "warm" ? "hero--warm" : "hero--charcoal"}`}
      id="hero"
      ref={heroRef}
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="hero-glow hero-glow-primary" />
        <span className="hero-glow hero-glow-secondary" />
        <span className="hero-ambient-lamp" />
        <span className="hero-grain" />
      </div>

      {/* Hanging Pull-Cord Light Switch on Top-Right */}
      <div className="hero-pull-switch">
        <button
          type="button"
          className="pull-switch-hit"
          onPointerDown={handlePullStart}
          onPointerMove={handlePullMove}
          onPointerUp={handlePullEnd}
          onPointerCancel={handlePullEnd}
          onKeyDown={handleKeyDown}
          style={{ "--pull-distance": `${pullDistance}px` }}
          aria-label="Pull cord to switch hero atmosphere"
          title="Pull down or click to change atmosphere"
        >
          <span className="pull-ceiling-mount" />
          <span className="pull-cord" />
          <span className="pull-knob">
            <span className="pull-knob-gem" />
          </span>
        </button>
        <span className="pull-hint">
          {atmosphere === "warm" ? "AMBER STUDIO" : "PULL SWITCH"}
        </span>
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow reveal-hero reveal-delay-1">
            <span className="eyebrow-line" aria-hidden="true" />
            <span>WELCOME TO MY LITTLE WORLD</span>
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>PORTFOLIO 2026</span>
          </div>

          <h1 className="hero-title reveal-hero reveal-delay-2">
            <span className="hero-greeting">Hello, I’m</span>
            <span className="hero-name">
              Keerthana<i>.</i>
            </span>
          </h1>

          <p className="hero-subtitle reveal-hero reveal-delay-3">
            Computer Science Student{" "}
            <span className="subtitle-divider" aria-hidden="true">
              /
            </span>{" "}
            Aspiring Software Developer
          </p>

          <p className="hero-bio reveal-hero reveal-delay-4">
            I love creating things that bring ideas to life. From writing code
            to exploring new technologies, I&apos;m always curious to learn,
            experiment and build something meaningful.
          </p>

          <div className="hero-tags reveal-hero reveal-delay-5">
            <span>CREATIVE THINKER</span>
            <span>TECH ENTHUSIAST</span>
            <span>ALWAYS LEARNING</span>
          </div>

          <div className="hero-actions reveal-hero reveal-delay-6">
            <button
              type="button"
              className="btn-editorial-primary"
              onClick={() => onNavigate("story")}
            >
              <span>Explore My Story</span>
              <span className="btn-arrow" aria-hidden="true">
                ↓
              </span>
            </button>

            <button
              type="button"
              className="btn-editorial-ghost"
              onClick={() => onNavigate("projects")}
            >
              <span>View Projects</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>
        </div>

        <div className="hero-portrait-col reveal-portrait">
          <div className="portrait-stage">
            <div className="portrait-frame-outline" aria-hidden="true" />
            <figure className="portrait-card">
              <div className="portrait-media">
                <img
                  src="/me.jpeg"
                  alt="Keerthana portrait"
                  className="portrait-photo"
                />
                <div className="portrait-vignette" aria-hidden="true" />
              </div>
              <figcaption className="portrait-caption">
                <span>FIG. 01 — A LITTLE SPACE FOR MY STORY</span>
                <span>CS · DEV</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="hero-footer-strip">
        <a
          href="#story"
          className="scroll-cue"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("story");
          }}
        >
          <span className="scroll-cue-track" aria-hidden="true">
            <span className="scroll-cue-thumb" />
          </span>
          <span>SCROLL TO EXPLORE</span>
        </a>

        <div className="hero-coordinates">
          <span>
            {atmosphere === "warm" ? "WARM AMBIENCE" : "CHARCOAL EDITION"}
          </span>
        </div>
      </div>
    </section>
  );
}
