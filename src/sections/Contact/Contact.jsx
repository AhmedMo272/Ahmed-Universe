import "./contact.css";
import { useUniverse } from "../../context/UniverseContext";
import contactContent from "../../data/contact";
import universeModes from "../../data/universeModes";

const Contact = () => {
  const { activeMode } = useUniverse();
  const careerCv = {
    label: activeMode.cvLabel || universeModes.generalCvLabel,
    url: activeMode.cvUrl || universeModes.generalCvUrl,
  };
  const { heading, description, links } = contactContent;

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2>
          {heading}
          <span style={{ color: activeMode.color, marginLeft: "10px" }}>
            {activeMode.icon}
          </span>
        </h2>

        <p>
          {description}
        </p>

        <div className="contact-grid">
          {links.map((item, i) => (
            <a
              key={i}
              href={item.label === "CV" ? careerCv.url : item.href}
              target="_blank"
              rel="noreferrer"
              style={{
                "--accent": activeMode.color,
              }}
              data-tooltip={item.desc}
            >
              <span className="contact-icon">{item.icon}</span>
              {item.label === "CV" ? `${careerCv.label} CV` : item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
