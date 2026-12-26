
import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";

import { auth, db } from "../firebase";

const ADMIN_UID = "vZHheH9FSQUN1b6NeCTpgoVtOYH2";

export default function AdminDashboard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [projectLink, setProjectLink] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const isAdmin = user?.uid === ADMIN_UID;

  // Listen for authentication changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.uid === ADMIN_UID) {
        setUser(currentUser);
      } else {
        setUser(null);

        if (currentUser) {
          signOut(auth);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Load projects and messages for the admin
  useEffect(() => {
    if (!isAdmin) return;

    const projectsQuery = query(
      collection(db, "projects"),
      orderBy("createdAt", "desc")
    );

    const messagesQuery = query(
      collection(db, "messages"),
      orderBy("createdAt", "desc")
    );

    const unsubscribeProjects = onSnapshot(
      projectsQuery,
      (snapshot) => {
        setProjects(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
      },
      (err) => setError(err.message)
    );

    const unsubscribeMessages = onSnapshot(
      messagesQuery,
      (snapshot) => {
        setMessages(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
      },
      (err) => setError(err.message)
    );

    return () => {
      unsubscribeProjects();
      unsubscribeMessages();
    };
  }, [isAdmin]);

  // Admin login
  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (result.user.uid !== ADMIN_UID) {
        await signOut(auth);
        setError("You are not authorized to access this dashboard.");
      }
    } catch (err) {
      setError("Login failed. Please check your email and password.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // Admin logout
  async function handleLogout() {
    try {
      await signOut(auth);
      setUser(null);
      setNotice("Logged out successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  // Add project
  async function addProject(e) {
    e.preventDefault();
    setError("");
    setNotice("");

    try {
      await addDoc(collection(db, "projects"), {
        title: title.trim(),
        description: description.trim(),
        technologies: technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        imageUrl: imageUrl.trim(),
        projectLink: projectLink.trim(),
        createdAt: serverTimestamp()
      });

      setTitle("");
      setDescription("");
      setTechnologies("");
      setImageUrl("");
      setProjectLink("");

      setNotice("Project added successfully!");
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete project
  async function deleteProject(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "projects", id));
      setNotice("Project deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  // Mark message as read
  async function markRead(id) {
    try {
      await updateDoc(doc(db, "messages", id), {
        read: true
      });
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete message
  async function deleteMessage(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "messages", id));
      setNotice("Message deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  // Login screen
  if (!isAdmin) {
    return (
      <main className="admin-page">
        <form className="admin-login" onSubmit={handleLogin}>
          <h1>Welcome Back</h1>
          <p>Keerthana's Portfolio Admin</p>

          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && <p className="admin-error">{error}</p>}
        </form>
      </main>
    );
  }

  // Dashboard screen
  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <h1>Portfolio Dashboard</h1>
          <p>Manage your personal portfolio</p>
        </div>

        <button onClick={handleLogout}>Logout</button>
      </header>

      {error && <p className="admin-error">{error}</p>}
      {notice && <p className="admin-notice">{notice}</p>}

      <section className="admin-section">
        <h2>Add a Project</h2>

        <form className="admin-project-form" onSubmit={addProject}>
          <input
            type="text"
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Project description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Technologies (Java, React, Firebase)"
            value={technologies}
            onChange={(e) => setTechnologies(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL or public image path"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />

          <input
            type="url"
            placeholder="Project link"
            value={projectLink}
            onChange={(e) => setProjectLink(e.target.value)}
          />

          <button type="submit">Add Project</button>
        </form>
      </section>

      <section className="admin-section">
        <h2>Your Projects ({projects.length})</h2>

        {projects.length === 0 && <p>No projects added yet.</p>}

        {projects.map((project) => (
          <article className="admin-item" key={project.id}>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>
                {(project.technologies || []).join(", ")}
              </small>
            </div>

            <button onClick={() => deleteProject(project.id)}>
              Delete
            </button>
          </article>
        ))}
      </section>

      <section className="admin-section">
        <h2>Messages ({messages.length})</h2>

        {messages.length === 0 && <p>No messages received yet.</p>}

        {messages.map((message) => (
          <article className="admin-item" key={message.id}>
            <div>
              <h3>{message.name}</h3>
              <p>{message.email}</p>
              <p>{message.message}</p>
              <small>{message.read ? "Read" : "Unread"}</small>
            </div>

            <div className="admin-actions">
              {!message.read && (
                <button onClick={() => markRead(message.id)}>
                  Mark Read
                </button>
              )}

              <button onClick={() => deleteMessage(message.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
