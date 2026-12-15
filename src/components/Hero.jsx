import { profile, projects } from "../data";

export default function Hero() {
  const liveCount = projects.filter((p) => p.live).length;

  return (
    <section className="hero" id="top">
      <p className="hero__eyebrow">Hola, soy {profile.name}</p>
      <h1>{profile.role}</h1>
      <p className="hero__text">{profile.tagline}</p>
      <div className="hero__cta">
        <a className="btn btn--primary" href="#proyectos">Ver proyectos</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <ul className="hero__stats">
        <li><strong>{projects.length}</strong> proyectos</li>
        <li><strong>{liveCount}</strong> en producción</li>
      </ul>
    </section>
  );
}