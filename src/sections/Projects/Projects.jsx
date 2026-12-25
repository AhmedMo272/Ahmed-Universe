import { motion } from "framer-motion";
import projectsContent from "../../data/projects";
import "./projects.css";

const Projects = () => {
  const { heading, intro, items } = projectsContent;

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {heading}
          </motion.h2>

          <p>{intro}</p>
        </div>

        <div className="projects-grid">
          {items.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="project-top">
                <h3>{project.title}</h3>
                <span>{project.type}</span>
              </div>

              <p className="project-desc">{project.description}</p>

              <div className="project-role">
                <strong>Role:</strong> {project.role}
              </div>

              <div className="project-stack">
                {project.stack.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <div className="project-impact">🚀 {project.impact}</div>

              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Project →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
