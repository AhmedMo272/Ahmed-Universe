import { motion } from "framer-motion";
import "./universeSelector.css";
import { useUniverse } from "../../context/UniverseContext";
import universeContent from "../../data/universeModes";

const UniverseSelector = () => {
  const { activeMode, setActiveMode } = useUniverse();
  const { label, headingFirst, headingSecond, intro, modes } = universeContent;

  return (
    <section id="universe" className="universe-section">
      <div className="container">
        <div className="universe-header">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-label"
          >
            {label}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {headingFirst}
            <br />
            {headingSecond}
          </motion.h2>
          <p className="universe-intro">{intro}</p>
        </div>

        <div className="universe-grid">
          {modes.map((mode) => (
            <motion.button
              key={mode.id}
              type="button"
              className={`universe-card ${
                activeMode.id === mode.id ? "active" : ""
              }`}
              aria-pressed={activeMode.id === mode.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              onClick={() => setActiveMode(mode)}
              style={{
                "--card-color": mode.color,
                border:
                  activeMode.id === mode.id
                    ? `1px solid ${mode.color}`
                    : "",
              }}
            >
              <div className="card-glow"></div>

              <div className="card-icon">{mode.icon}</div>

              <h3>{mode.title}</h3>

              <h4>{mode.subtitle}</h4>

              <p>{mode.description}</p>

              <span className="career-cv-hint">
                Matching CV: {mode.cvLabel || universeContent.generalCvLabel}
              </span>

              {activeMode.id === mode.id && (
                <span className="career-selected">Selected profile</span>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UniverseSelector;
