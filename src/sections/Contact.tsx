import { BiMailSend } from "react-icons/bi";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="main-section">
      <h2 className="main-section-title">Contact</h2>

      <div className="contact-grid">
        <a
          href="mailto:haotianluo123@outlook.com"
          className="contact-item"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BiMailSend />
          <span className="contact-link">haotianluo123@outlook.com</span>
        </a>

        <a
          href="https://github.com/haotianluo88"
          className="contact-item"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiGithub />
          <span className="contact-link">github.com/haotianluo88</span>
        </a>

        <a
          href="https://linkedin.com/in/haotianluo88"
          className="contact-item"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiLinkedin />
          <span className="contact-link">linkedin.com/in/haotianluo88</span>
        </a>
      </div>
    </section>
  );
}
