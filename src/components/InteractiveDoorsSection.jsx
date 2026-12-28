import { useState } from "react";

const archDoors = [
  {
    id: "ai",
    number: "01",
    tone: "green",
    categoryLabel: "AI & COMPANIONSHIP",
    title: "Bloom AI",
    subtitle: "AI Conversations & Multilingual Companion",
    summary:
      "Step inside conversational AI built with React Native, Expo, JavaScript, and the Gemini API.",
    matchTitle: "Bloom AI",
  },
  {
    id: "knowledge",
    number: "02",
    tone: "purple",
    categoryLabel: "LEARNING & STRUCTURE",
    title: "KnowFlow",
    subtitle: "Intelligent Knowledge Management",
    summary:
      "Explore structured learning and intelligent knowledge organization designed for clarity.",
    matchTitle: "KnowFlow",
  },
  {
    id: "health",
    number: "03",
    tone: "blue",
    categoryLabel: "HEALTHCARE ACCESS",
    title: "MedCheck",
    subtitle: "Digital Health Information Platform",
    summary:
      "Discover healthcare-focused engineering aimed at making vital health information easier to reach.",
    matchTitle: "MedCheck",
  },
  {
    id: "all",
    number: "04",
    tone: "orange",
    categoryLabel: "FULL ARCHIVE",
    title: "All Works",
    subtitle: "Complete Project Collection",
    summary:
      "Open the full showcase of every project built, deployed, and stored live from Firestore.",
    matchTitle: "ALL",
  },
];

export default function InteractiveDoorsSection({
  visible,
  sectionRef,
  onSelectDoorProject,
}) {
  const [openingId, setOpeningId] = useState(null);
  const [activeDoor, setActiveDoor] = useState(null);

  const handleDoorClick = (door) => {
    if (openingId !== null || activeDoor !== null) return;
    setOpeningId(door.id);
  };

  const handleTransitionEnd = (event, door) => {
    if (
      event.propertyName === "transform" &&
      event.target === event.currentTarget &&
      openingId === door.id
    ) {
      setActiveDoor(door);
    }
  };

  const closeDoorModal = () => {
    setActiveDoor(null);
    setOpeningId(null);
  };

  const handleExploreProject = () => {
    if (!activeDoor) return;
    const target = activeDoor.matchTitle;
    closeDoorModal();
    onSelectDoorProject(target);
  };

  return (
    <section
      className={`doors-section ${visible ? "is-visible" : ""}`}
      id="doors"
      ref={sectionRef}
    >
      <div className="section-container">
        <div className="section-header-row">
          <div className="editorial-label">
            <span className="label-index">02</span>
            <span className="label-rule" aria-hidden="true" />
            <span>BEHIND EVERY DOOR</span>
          </div>
          <span className="editorial-meta">INTERACTIVE PORTALS</span>
        </div>

        <div className="doors-intro">
          <h2 className="editorial-heading centered">
            Choose an <i>arched door.</i>
          </h2>
          <p className="doors-subtitle">
            Each pastel architectural door opens to a different project chapter
            in my portfolio. Hover to inspect, click to swing it open.
          </p>
        </div>

        <div className="arched-doors-grid">
          {archDoors.map((door, index) => {
            const isOpening = openingId === door.id;
            return (
              <div
                key={door.id}
                className={`arch-door-slot tone-${door.tone}`}
                style={{ "--door-index": index }}
              >
                <div className="arch-door-pedestal">
                  <div className="arch-casing">
                    <div className="arch-hinge arch-hinge-top" aria-hidden="true" />
                    <div className="arch-hinge arch-hinge-bottom" aria-hidden="true" />

                    <div className="arch-interior">
                      <span className="arch-interior-glow" aria-hidden="true" />
                      <span className="arch-interior-star" aria-hidden="true">
                        ✦
                      </span>
                      <span className="arch-interior-label">
                        {door.categoryLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      className={`arch-leaf ${isOpening ? "is-opening" : ""}`}
                      onClick={() => handleDoorClick(door)}
                      onTransitionEnd={(event) =>
                        handleTransitionEnd(event, door)
                      }
                      disabled={openingId !== null || activeDoor !== null}
                      aria-label={`Open ${door.title} door`}
                    >
                      <span className="arch-molding" aria-hidden="true" />
                      <span className="arch-lower-panel" aria-hidden="true" />

                      <span className="arch-door-num">{door.number}</span>

                      <span className="arch-door-body">
                        <span className="arch-door-cat">
                          {door.categoryLabel}
                        </span>
                        <span className="arch-door-title">{door.title}</span>
                      </span>

                      <span className="arch-door-knob" aria-hidden="true">
                        <span className="knob-plate" />
                        <span className="knob-sphere" />
                      </span>

                      <span className="arch-door-cta">OPEN DOOR ↗</span>
                    </button>
                  </div>
                  <div className="arch-threshold-shadow" aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeDoor && (
        <div
          className="modal"
          onClick={closeDoorModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="door-modal-title"
        >
          <div
            className="modal-content door-reveal-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header-row">
              <span className="modal-number">
                DOOR {activeDoor.number} · {activeDoor.categoryLabel}
              </span>
              <button
                type="button"
                className="modal-close-icon"
                onClick={closeDoorModal}
                aria-label="Close door preview"
              >
                ✕
              </button>
            </div>

            <h2 id="door-modal-title">{activeDoor.title}</h2>
            <p className="door-modal-subtitle">{activeDoor.subtitle}</p>
            <p className="modal-lead">{activeDoor.summary}</p>

            <div className="door-modal-actions">
              <button
                type="button"
                className="btn-modal-primary"
                onClick={handleExploreProject}
              >
                {activeDoor.matchTitle === "ALL"
                  ? "Browse All Projects ↓"
                  : `Inspect ${activeDoor.title} Below ↓`}
              </button>
              <button
                type="button"
                className="modal-return-btn"
                onClick={closeDoorModal}
              >
                Close Door
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
