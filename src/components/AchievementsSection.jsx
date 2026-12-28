import { useState } from "react";

const filterCategories = [
  "All",
  "Hackathons",
  "Wins & Awards",
  "Certifications",
  "Leadership",
];

const achievements = [
  {
    id: "ecovex-treasurer",
    title: "Ecovex Club — Treasurer",
    category: "Leadership",
    date: "Campus Leadership",
    description:
      "Serving as Treasurer for Ecovex Club, managing budgeting, resource allocation, and collaborative student initiatives.",
  },
  {
    id: "hackathon-volunteer",
    title: "Hackathon Volunteer",
    category: "Hackathons",
    date: "Technical Events",
    description:
      "Volunteered at college hackathons to coordinate logistics, support participating teams, and help technical events run smoothly.",
  },
  {
    id: "tp-events",
    title: "Training & Placement Events",
    category: "Leadership",
    date: "Campus Volunteering",
    description:
      "Contributed to organizing and supporting Training & Placement sessions and student career-readiness events.",
  },
];

export default function AchievementsSection({ visible, sectionRef }) {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredAchievements =
    selectedFilter === "All"
      ? achievements
      : achievements.filter((item) => item.category === selectedFilter);

  return (
    <section
      className={`achievements-section ${visible ? "is-visible" : ""}`}
      id="achievements"
      ref={sectionRef}
    >
      <div className="section-container">
        <div className="section-header-row">
          <div className="editorial-label">
            <span className="label-index">04</span>
            <span className="label-rule" aria-hidden="true" />
            <span>RECOGNITION &amp; ROLES</span>
          </div>
          <span className="editorial-meta">MILESTONES &amp; CONTRIBUTIONS</span>
        </div>

        <div className="achievements-top">
          <div>
            <h2 className="editorial-heading">
              Achievements &amp; <i>Milestones.</i>
            </h2>
            <p className="achievements-subtitle">
              Leadership roles, hackathon volunteering, and campus contributions
              along my Computer Science journey.
            </p>
          </div>

          <div
            className="achievement-filters"
            role="tablist"
            aria-label="Filter achievements by category"
          >
            {filterCategories.map((category) => {
              const count =
                category === "All"
                  ? achievements.length
                  : achievements.filter((item) => item.category === category)
                      .length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedFilter === category}
                  className={`filter-pill ${
                    selectedFilter === category ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedFilter(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredAchievements.length === 0 ? (
          <div className="achievements-empty">
            <p>
              No entries recorded under <strong>{selectedFilter}</strong> yet.
            </p>
            <button
              type="button"
              className="btn-reset-filter"
              onClick={() => setSelectedFilter("All")}
            >
              Show All Milestones
            </button>
          </div>
        ) : (
          <div className="achievements-grid">
            {filteredAchievements.map((item, index) => (
              <article
                key={item.id}
                className="achievement-card"
                style={{ "--ach-index": index }}
              >
                <div className="achievement-card-top">
                  <span className="achievement-badge">{item.category}</span>
                  <span className="achievement-date">{item.date}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="achievement-card-footer">
                  <span className="achievement-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="achievement-check">VERIFIED MILESTONE</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
