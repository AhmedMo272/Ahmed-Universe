import "./events.css";
import events from "../../data/events";
import eventStatsContent from "../../data/eventStats";
import { useState } from "react";
import { motion } from "framer-motion";

const Events = () => {
  const [activeFilter, setActiveFilter] = useState(eventStatsContent.allFilter);
  const categories = [
    eventStatsContent.allFilter,
    ...new Set(events.map((event) => event.category)),
  ];
  const currentFilter = categories.includes(activeFilter)
    ? activeFilter
    : eventStatsContent.allFilter;

  const filteredEvents =
    currentFilter === eventStatsContent.allFilter
      ? events
      : events.filter((event) => event.category === currentFilter);
  const completedMissions = events.filter(
    (event) => event.status.toLowerCase() === "completed",
  ).length;

  return (
    <section className="events-section">
      <div className="container">
        <div className="events-header">
          <p className="events-label">{eventStatsContent.label}</p>

          <h2>
            {eventStatsContent.headingTemplate.replace("{count}", events.length)}
          </h2>

          <div className="operator-stats">
            <div className="stat-card">
              <h3>{completedMissions}+</h3>
              <p>{eventStatsContent.missionsLabel}</p>
            </div>

            <div className="stat-card">
              <h3>{eventStatsContent.peopleImpacted}</h3>
              <p>{eventStatsContent.peopleImpactedLabel}</p>
            </div>

            <div className="stat-card">
              <h3>{eventStatsContent.leadershipRoles}</h3>
              <p>{eventStatsContent.leadershipRolesLabel}</p>
            </div>
          </div>
        </div>

        <div className="filter-tabs">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`filter-btn ${currentFilter === category ? "active" : ""}`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="events-grid">
          {filteredEvents.map((event, index) => (
            <motion.div
              className="event-card"
              key={`${event.title}-${index}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              style={{
                "--event-color": event.vibeColor,
              }}
            >
              <div className="event-glow"></div>

              <div className="event-top">
                <span className="event-icon">{event.icon}</span>

                <span className="event-status">{event.status}</span>
              </div>

              <h3>{event.title}</h3>

              <h4>{event.role}</h4>

              <p className="event-date">{event.date}</p>

              <p className="event-description">{event.description}</p>

              <div className="event-bottom">
                <span>{event.category}</span>

                <span>{event.scale}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
