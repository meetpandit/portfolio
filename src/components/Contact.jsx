import { profile } from "../data/profile";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="contact-card">
        <div>
          <h2>Let's work together</h2>
          <p>
            Open to remote roles &middot; {profile.location} &middot; flexible with any time zone
          </p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
