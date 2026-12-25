import { motion } from "framer-motion";
import "./vision.css";
import visionContent from "../../data/vision";

const Vision = () => {
  const content = visionContent;

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  return (
    <section id="vision" className="vision-section">
      <div className="container">
        <div className="vision-glow"></div>

        <motion.div
          className="vision-content"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="vision-label">{content.label}</p>

          <h2>
            {content.headingFirst}
            <br />
            {content.headingSecond}
          </h2>

          <p className="vision-text">{content.description}</p>

          <div className="vision-buttons">
            <button
              className="vision-primary"
              onClick={() => {
                scrollToSection(content.primaryTarget);
              }}
            >
              {content.primaryButton}
            </button>

            <a
              href={content.secondaryLink}
              target="_blank"
              className="vision-secondary"
            >
              {content.secondaryButton}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;
