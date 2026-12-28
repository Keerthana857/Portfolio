import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

import { db } from "../firebase";

function sanitizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  return rawUrl.replace(/\*+/g, "").trim();
}

function getProjectYear(project) {
  if (project.year) return String(project.year);
  if (project.createdAt && typeof project.createdAt.toDate === "function") {
    return String(project.createdAt.toDate().getFullYear());
  }
  return "2026";
}

function getProjectLinks(project) {
  const cleanPrimary = sanitizeUrl(project.projectLink);
  const explicitGithub = sanitizeUrl(project.githubUrl);
  const explicitLive = sanitizeUrl(project.liveUrl);

  const isPrimaryGithub = cleanPrimary.toLowerCase().includes("github.com");

  const githubUrl = explicitGithub || (isPrimaryGithub ? cleanPrimary : "");
  const liveUrl =
    explicitLive || (!isPrimaryGithub && cleanPrimary ? cleanPrimary : "");

  return { githubUrl, liveUrl };
}

function ProjectVisual({ project, index, compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.imageUrl) && !imgFailed;
  const year = getProjectYear(project);
  const monogram = (project.title || "P").slice(0, 2).toUpperCase();

  return (
    <div className={`project-visual ${compact ? "is-compact" : ""}`}>
      {showImage ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          className="project-image"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="project-editorial-plate">
          <div className="plate-grid-pattern" aria-hidden="true" />
          <div className="plate-top-row">
            <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
            <span>{year}</span>
          </div>
          <div className="plate-monogram">{monogram}</div>
          <div className="plate-bottom-row">
            <span>{project.title}</span>
            <span>
              {project.technologies?.length > 0
                ? `${project.technologies.length} TECH`
                : "FIRESTORE"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectGallery({
  visible = true,
  sectionRef,
  focusedProjectTitle,
  onFocusProject,
}) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const projectsQuery = query(
      collection(db, "projects"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      projectsQuery,
      (snapshot) => {
        const items = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));
        setProjects(items);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error("Project loading error:", err);
        setError("Unable to load projects. Please try again later.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  let safeIndex = 0;
  if (projects.length > 0 && focusedProjectTitle && focusedProjectTitle !== "ALL") {
    const matchIndex = projects.findIndex(
      (project) =>
        project.title?.toLowerCase() === focusedProjectTitle.toLowerCase()
    );
    if (matchIndex !== -1) {
      safeIndex = matchIndex;
    }
  }

  const activeProject = projects[safeIndex] || null;

  const selectIndex = (nextIndex) => {
    if (projects.length === 0) return;
    const normalized = (nextIndex + projects.length) % projects.length;
    const target = projects[normalized];
    if (target && onFocusProject) {
      onFocusProject(target.title);
    }
  };

  return (
    <section
      className={`projects-section ${visible ? "is-visible" : ""}`}
      id="projects"
      ref={sectionRef}
    >
      <div className="section-container">
        <div className="section-header-row">
          <div className="editorial-label">
            <span className="label-index">03</span>
            <span className="label-rule" aria-hidden="true" />
            <span>SELECTED WORKS</span>
          </div>
          <span className="editorial-meta">
            LIVE FIRESTORE ARCHIVE · {projects.length}{" "}
            {projects.length === 1 ? "PROJECT" : "PROJECTS"}
          </span>
        </div>

        <div className="projects-heading-row">
          <div>
            <h2 className="editorial-heading">
              Ideas turned into <i>software.</i>
            </h2>
            <p className="projects-subtitle">
              Every project below is loaded live from my Firestore database and
              managed through my portfolio dashboard.
            </p>
          </div>

          {projects.length > 1 && (
            <div className="projects-nav-controls">
              <button
                type="button"
                className="project-step-btn"
                onClick={() => selectIndex(safeIndex - 1)}
                aria-label="Previous project"
              >
                ← Prev
              </button>
              <span className="project-counter">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="project-step-btn"
                onClick={() => selectIndex(safeIndex + 1)}
                aria-label="Next project"
              >
                Next →
              </button>
            </div>
          )}
        </div>

        {loading && (
          <div className="gallery-status">
            Loading my projects from Firestore...
          </div>
        )}

        {!loading && error && <div className="gallery-status">{error}</div>}

        {!loading && !error && projects.length === 0 && (
          <div className="gallery-status">
            My projects will appear here soon. Stay tuned!
          </div>
        )}

        {!loading && !error && activeProject && (
          <>
            <div
              className="project-tabs"
              role="tablist"
              aria-label="Select project"
            >
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={index === safeIndex}
                  className={`project-tab-btn ${
                    index === safeIndex ? "is-active" : ""
                  }`}
                  onClick={() => selectIndex(index)}
                >
                  <span className="tab-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{project.title}</span>
                </button>
              ))}
            </div>

            <article className="project-spotlight" key={activeProject.id}>
              <ProjectVisual
                key={`spotlight-${activeProject.id}`}
                project={activeProject}
                index={safeIndex}
              />

              <div className="spotlight-body">
                <div className="spotlight-meta">
                  <span className="spotlight-index">
                    FEATURED · {String(safeIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="spotlight-year">
                    {getProjectYear(activeProject)}
                  </span>
                </div>

                <h3>{activeProject.title}</h3>
                <p className="spotlight-desc">{activeProject.description}</p>

                {activeProject.technologies?.length > 0 && (
                  <div className="project-technologies">
                    {activeProject.technologies.map((tech, idx) => (
                      <span key={`${tech}-${idx}`}>{tech}</span>
                    ))}
                  </div>
                )}

                {(() => {
                  const { githubUrl, liveUrl } = getProjectLinks(activeProject);
                  if (!githubUrl && !liveUrl) {
                    return (
                      <p className="project-link-note">
                        Repository or live preview link not added yet.
                      </p>
                    );
                  }
                  return (
                    <div className="project-links-row">
                      {githubUrl && (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn is-primary"
                        >
                          View on GitHub ↗
                        </a>
                      )}
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn is-secondary"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  );
                })()}
              </div>
            </article>

            <div className="project-gallery">
              {projects.map((project, index) => {
                const { githubUrl, liveUrl } = getProjectLinks(project);
                const isSelected = index === safeIndex;

                return (
                  <article
                    className={`project-card ${isSelected ? "is-selected" : ""}`}
                    key={project.id}
                    onClick={() => selectIndex(index)}
                  >
                    <ProjectVisual project={project} index={index} compact />

                    <div className="project-card-content">
                      <div className="card-top-meta">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <span>{getProjectYear(project)}</span>
                      </div>

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      {project.technologies?.length > 0 && (
                        <div className="project-technologies">
                          {project.technologies.map((technology, idx) => (
                            <span key={`${technology}-${idx}`}>
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}

                      <div
                        className="project-card-actions"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {githubUrl && (
                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            GITHUB ↗
                          </a>
                        )}
                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            LIVE DEMO ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
