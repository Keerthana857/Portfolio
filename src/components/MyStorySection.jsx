const skills = [
  "Java",
  "Python",
  "HTML & CSS",
  "JavaScript",
  "React",
  "SQL",
];

const timelineItems = [
  {
    tag: "EDUCATION",
    period: "ONGOING",
    title: "Computer Science Student",
    detail:
      "Pursuing Computer Science with a strong foundation in programming, web technologies, databases, and creative problem-solving.",
  },
  {
    tag: "LEADERSHIP",
    period: "CAMPUS ROLE",
    title: "Ecovex Club — Treasurer",
    detail:
      "Managing club finances, coordinating student initiatives, and supporting collaborative campus activities.",
  },
  {
    tag: "COMMUNITY",
    period: "VOLUNTEERING",
    title: "Hackathon Volunteer & T&P Events",
    detail:
      "Volunteering in hackathons and Training & Placement events, supporting technical teams and campus organization.",
  },
  {
    tag: "ENGINEERING JOURNEY",
    period: "LEARNING · BUILDING · GROWING",
    title: "Turning Ideas into Software",
    detail:
      "Continuously experimenting and building real applications across AI, learning platforms, and healthcare—including Bloom AI, KnowFlow, and MedCheck.",
  },
];

export default function MyStorySection({ visible, sectionRef }) {
  return (
    <section
      className={`story-section ${visible ? "is-visible" : ""}`}
      id="story"
      ref={sectionRef}
    >
      <div className="section-container">
        <div className="section-header-row">
          <div className="editorial-label">
            <span className="label-index">01</span>
            <span className="label-rule" aria-hidden="true" />
            <span>MY STORY</span>
          </div>
          <span className="editorial-meta">ABOUT · TOOLKIT · JOURNEY</span>
        </div>

        <div className="story-grid">
          <div className="story-left">
            <h2 className="editorial-heading">
              Curious by nature,
              <br />
              <i>building</i> with intent.
            </h2>

            <div className="story-divider" aria-hidden="true" />

            <p className="story-lead">
              I&apos;m Keerthana, a Computer Science student who loves exploring
              technology, building creative ideas and turning imagination into
              reality.
            </p>

            <p className="story-body">
              My journey is shaped by four continuous habits: learning,
              building, experimenting, and growing. Whether I&apos;m designing an
              interactive interface, exploring AI-powered companions, or
              organizing campus technical events, I care deeply about crafting
              software that feels thoughtful and useful.
            </p>

            <div className="story-toolkit">
              <span className="toolkit-label">TECHNICAL TOOLKIT</span>
              <div className="toolkit-pills">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="story-right">
            <div className="timeline-header">
              <span>TIMELINE &amp; MILESTONES</span>
              <span>EVERY STEP MATTERS</span>
            </div>

            <div className="story-timeline">
              {timelineItems.map((item, index) => (
                <article
                  className="timeline-item"
                  key={item.title}
                  style={{ "--item-index": index }}
                >
                  <div className="timeline-marker" aria-hidden="true">
                    <span className="timeline-dot" />
                  </div>
                  <div className="timeline-card">
                    <div className="timeline-meta">
                      <span className="timeline-tag">{item.tag}</span>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
