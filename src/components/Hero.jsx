import { profile } from "../data/profile";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero-text">
        {profile.openToRemote && (
          <span className="remote-badge">
            <span className="dot" /> OPEN TO REMOTE
          </span>
        )}
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View projects
          </a>
        </div>
      </div>

      <div className="hero-stats">
        {profile.stats.map((stat) => (
          <div className="card stat" key={stat.value}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
