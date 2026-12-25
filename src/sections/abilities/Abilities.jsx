import "./abilities.css";
import { motion } from "framer-motion";
import { useUniverse } from "../../context/UniverseContext";
import abilitiesContent from "../../data/abilities";

const Abilities = () => {
  const { activeMode } = useUniverse();
  const currentAbilities = abilitiesContent.byUniverse[activeMode.id] || [];

  return (
    <section className="abilities-section">
      <div className="container">
        <motion.div
          className="abilities-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="abilities-label" style={{ color: activeMode.color }}>
            {abilitiesContent.label}
          </p>

          <h2>
            {!activeMode.id
              ? abilitiesContent.promptHeading
              : abilitiesContent.headingTemplate.replace("{mode}", activeMode.title)}
          </h2>

          <span>{abilitiesContent.description}</span>
        </motion.div>

        <div className="abilities-grid">
          {currentAbilities.map((ability, index) => (
            <motion.div
              className="ability-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              viewport={{ once: true }}
              style={{
                "--ability-color": activeMode.color,
              }}
            >
              <div className="ability-top">
                <h3>{ability.name}</h3>

                <span>{ability.level}%</span>
              </div>

              <div className="ability-bar">
                <motion.div
                  className="ability-progress"
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${ability.level}%`,
                  }}
                  transition={{
                    duration: 1,
                    delay: index * 0.15,
                  }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Abilities;
