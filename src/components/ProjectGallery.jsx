
import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query
} from "firebase/firestore";

import { db } from "../firebase";

export default function ProjectGallery() {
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
        setProjects(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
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

  if (loading) {
    return <p className="gallery-status">Loading my projects...</p>;
  }

  if (error) {
    return <p className="gallery-status">{error}</p>;
  }

  if (projects.length === 0) {
    return (
      <p className="gallery-status">
        My projects will appear here soon. Stay tuned!
      </p>
    );
  }

  return (
    <div className="project-gallery">
      {projects.map((project) => (
        <article className="project-card" key={project.id}>
          {project.imageUrl && (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="project-image"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}

          <div className="project-card-content">
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            {project.technologies?.length > 0 && (
              <div className="project-technologies">
                {project.technologies.map((technology, index) => (
                  <span key={index}>{technology}</span>
                ))}
              </div>
            )}

            {project.projectLink && (
              <a
                href={project.projectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                VIEW PROJECT ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
