import { useState } from "react";
import { Link } from "react-router-dom";
import abilitiesData from "../../data/abilities";
import contactData from "../../data/contact";
import eventStatsData from "../../data/eventStats";
import eventsData from "../../data/events";
import experienceMapData from "../../data/experienceMap";
import heroData from "../../data/hero";
import journeyData from "../../data/journey";
import leaderData from "../../data/leaderData";
import leadershipData from "../../data/leadershipData";
import memoriesData from "../../data/memories";
import projectsData from "../../data/projects";
import universeModesData from "../../data/universeModes";
import visionData from "../../data/vision";
import ContentTreeEditor from "./ContentTreeEditor";
import "./eventsDashboard.css";

const contentSections = [
  { id: "hero", label: "Hero", data: heroData },
  { id: "universeModes", label: "Career Profiles", data: universeModesData },
  { id: "eventStats", label: "Event Stats", data: eventStatsData },
  { id: "projects", label: "Projects", data: projectsData },
  { id: "journey", label: "Journey", data: journeyData },
  { id: "abilities", label: "Abilities", data: abilitiesData },
  { id: "experienceMap", label: "Experience Map", data: experienceMapData },
  { id: "leadershipData", label: "Leadership Roles", data: leadershipData },
  { id: "leaderData", label: "Leadership Impact", data: leaderData },
  { id: "memories", label: "Memories", data: memoriesData },
  { id: "vision", label: "Vision", data: visionData },
  { id: "contact", label: "Contact", data: contactData },
];

const dashboardSections = [
  { id: "events", label: "Events" },
  ...contentSections.map(({ id, label }) => ({ id, label })),
];

const emptyEvent = () => ({
  title: "",
  role: "",
  date: "",
  year: new Date().getFullYear().toString(),
  category: "",
  description: "",
  status: "Completed",
  scale: "",
  icon: "🎯",
  vibeColor: "#60a5fa",
});

const EventsDashboard = () => {
  const [activeSection, setActiveSection] = useState("events");
  const [events, setEvents] = useState(eventsData);
  const [contentDraft, setContentDraft] = useState(() =>
    Object.fromEntries(contentSections.map(({ id, data }) => [id, data])),
  );
  const [form, setForm] = useState(emptyEvent);
  const [editingIndex, setEditingIndex] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [contentNotice, setContentNotice] = useState("");
  const [contentError, setContentError] = useState("");

  const resetForm = () => {
    setForm(emptyEvent());
    setEditingIndex(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const updatedEvents = [...events];

    if (editingIndex === null) {
      updatedEvents.unshift(form);
    } else {
      updatedEvents[editingIndex] = form;
    }

    setEvents(updatedEvents);
    setNotice(editingIndex === null ? "Event added to this draft." : "Event updated in this draft.");
    setError("");
    resetForm();
  };

  const editEvent = (index) => {
    setForm({ ...events[index] });
    setEditingIndex(index);
    setNotice("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteEvent = (index) => {
    if (!window.confirm(`Delete "${events[index].title}" from this draft?`)) {
      return;
    }

    setEvents(events.filter((_, eventIndex) => eventIndex !== index));
    if (editingIndex === index) {
      resetForm();
    } else if (editingIndex !== null && editingIndex > index) {
      setEditingIndex(editingIndex - 1);
    }
    setNotice("Event removed from this draft.");
    setError("");
  };

  const saveEventsFile = async () => {
    setNotice("");
    setError("");

    try {
      const response = await fetch("/__events/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(events),
      });
      if (!response.headers.get("content-type")?.includes("application/json")) {
        throw new Error(
          "Automatic saving is available while running the local Vite development server (npm run dev).",
        );
      }
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The events file could not be saved.");
      }

      setNotice(`${result.message} Commit and push your changes to publish them.`);
    } catch (saveError) {
      setError(
        saveError instanceof TypeError
          ? "Automatic saving is available while running the local Vite development server (npm run dev)."
          : saveError.message,
      );
    }
  };

  const savePageData = async () => {
    setContentNotice("");
    setContentError("");

    try {
      const response = await fetch("/__page-data/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionId: activeSection,
          data: contentDraft[activeSection],
        }),
      });
      if (!response.headers.get("content-type")?.includes("application/json")) {
        throw new Error(
          "Automatic saving is available while running the local Vite development server (npm run dev).",
        );
      }
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Page data could not be saved.");
      }

      setContentNotice(`${result.message} Commit and push your changes to publish them.`);
    } catch (saveError) {
      setContentError(
        saveError instanceof TypeError
          ? "Automatic saving is available while running the local Vite development server (npm run dev)."
          : saveError.message,
      );
    }
  };

  const updateContentSection = (section, value) => {
    setContentDraft((current) => ({ ...current, [section]: value }));
    setContentNotice("");
    setContentError("");
  };

  const activeContentSection = contentSections.find(
    (section) => section.id === activeSection,
  );

  return (
    <main className="events-dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">AHMED VERSE · LOCAL SITE EDITOR</p>
          <h1>Website Dashboard</h1>
          <p className="dashboard-intro">
            Manage events and edit the data for each portfolio section.
          </p>
        </div>
        <Link className="dashboard-back-link" to="/">
          Back to website
        </Link>
      </header>

      <aside className="dashboard-notice">
        Run the project locally with <code>npm run dev</code>. Saves update the
        related files in <code>src/data</code>; uploaded images go to{" "}
        <code>public/assets/images</code>. Commit and push your changes to
        publish them. The hosted dashboard cannot write to your computer.
      </aside>

      <nav className="dashboard-section-tabs" aria-label="Website sections">
        {dashboardSections.map((section) => (
          <button
            key={section.id}
            className={`dashboard-section-tab ${activeSection === section.id ? "active" : ""}`}
            type="button"
            aria-pressed={activeSection === section.id}
            onClick={() => setActiveSection(section.id)}
          >
            {section.label}
          </button>
        ))}
      </nav>

      {activeSection === "events" ? (
        <>
          <section className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <div>
                <p className="dashboard-eyebrow">
                  {editingIndex === null ? "NEW ENTRY" : "EDIT ENTRY"}
                </p>
                <h2>{editingIndex === null ? "Add an event" : "Update event"}</h2>
              </div>
              <span className="dashboard-event-count">{events.length} events</span>
            </div>

            <form className="event-editor-form" onSubmit={handleSubmit}>
              <label>
                Event title
                <input
                  required
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                />
              </label>
              <label>
                Role
                <input
                  required
                  value={form.role}
                  onChange={(event) => setForm({ ...form, role: event.target.value })}
                />
              </label>
              <label>
                Date
                <input
                  required
                  placeholder="November 2026"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                />
              </label>
              <label>
                Year
                <input
                  required
                  value={form.year}
                  onChange={(event) => setForm({ ...form, year: event.target.value })}
                />
              </label>
              <label>
                Category
                <input
                  required
                  placeholder="Sports, Technology, etc."
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value })}
                />
              </label>
              <label>
                Scale
                <input
                  required
                  value={form.scale}
                  onChange={(event) => setForm({ ...form, scale: event.target.value })}
                />
              </label>
              <label>
                Status
                <input
                  required
                  value={form.status}
                  onChange={(event) => setForm({ ...form, status: event.target.value })}
                />
              </label>
              <label>
                Card icon
                <input
                  required
                  value={form.icon}
                  onChange={(event) => setForm({ ...form, icon: event.target.value })}
                />
              </label>
              <label>
                Accent color
                <input
                  className="dashboard-color-input"
                  type="color"
                  value={form.vibeColor}
                  onChange={(event) => setForm({ ...form, vibeColor: event.target.value })}
                />
              </label>
              <label className="event-editor-description">
                Description
                <textarea
                  required
                  rows="4"
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                />
              </label>

              <div className="event-editor-actions">
                <button className="dashboard-primary-button" type="submit">
                  {editingIndex === null ? "Add event" : "Save event"}
                </button>
                {editingIndex !== null && (
                  <button
                    className="dashboard-secondary-button"
                    type="button"
                    onClick={resetForm}
                  >
                    Cancel edit
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <div>
                <p className="dashboard-eyebrow">CURRENT DRAFT</p>
                <h2>Manage events</h2>
              </div>
              <button
                className="dashboard-primary-button"
                type="button"
                onClick={saveEventsFile}
              >
                Save to project
              </button>
            </div>

            {notice && <p className="dashboard-feedback" role="status">{notice}</p>}
            {error && <p className="dashboard-error" role="alert">{error}</p>}

            <div className="dashboard-event-list">
              {events.map((event, index) => (
                <article className="dashboard-event-row" key={`${event.title}-${index}`}>
                  <span className="dashboard-event-icon" aria-hidden="true">
                    {event.icon}
                  </span>
                  <div className="dashboard-event-details">
                    <h3>{event.title}</h3>
                    <p>{event.role} · {event.date} · {event.category}</p>
                  </div>
                  <div className="dashboard-row-actions">
                    <button
                      className="dashboard-secondary-button"
                      type="button"
                      onClick={() => editEvent(index)}
                    >
                      Edit
                    </button>
                    <button
                      className="dashboard-delete-button"
                      type="button"
                      onClick={() => deleteEvent(index)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
              {events.length === 0 && (
                <p className="dashboard-empty-state">No events yet. Add one above.</p>
              )}
            </div>
          </section>
        </>
      ) : (
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <p className="dashboard-eyebrow">PAGE DATA</p>
              <h2>{activeContentSection?.label}</h2>
            </div>
            <button
              className="dashboard-primary-button"
              type="button"
              onClick={savePageData}
            >
              Save section
            </button>
          </div>

          <p className="dashboard-content-help">
            Edit the content shown by this section. Saving updates its own file
            in <code>src/data</code>.
          </p>

          {contentNotice && (
            <p className="dashboard-feedback" role="status">{contentNotice}</p>
          )}
          {contentError && (
            <p className="dashboard-error" role="alert">{contentError}</p>
          )}

          <ContentTreeEditor
            data={contentDraft[activeSection]}
            onChange={(value) => updateContentSection(activeSection, value)}
          />
        </section>
      )}
    </main>
  );
};

export default EventsDashboard;
