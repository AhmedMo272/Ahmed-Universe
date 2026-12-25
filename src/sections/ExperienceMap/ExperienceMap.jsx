import { motion } from "framer-motion";
import experienceMapContent from "../../data/experienceMap";
import "./experienceMap.css";

const ExperienceMap = () => {
  const { heading, description, items } = experienceMapContent;

  return (
    <section className="map-section">
      <div className="container">
        <div className="map-header">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {heading}
          </motion.h2>
          <p className="map-description">{description}</p>
        </div>

        <div className="map-container">
          {items.map((item, index) => (
            <motion.div
              key={index}
              className="map-node"
              whileHover={{ scale: 1.1 }}
              style={{
                borderColor: item.color,
                boxShadow: `0 0 20px ${item.color}30`,
              }}
            >
              <div className="node-dot" style={{ background: item.color }} />

              <h3>{item.title}</h3>

              <span>{item.type}</span>

              <p className="map-connections">{item.connections.join(" · ")}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceMap;
