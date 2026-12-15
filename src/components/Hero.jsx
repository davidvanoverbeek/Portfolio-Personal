import { profile, projects } from "../data";

export default function Hero() {
  const liveCount = projects.filter((p) => p.live && p.status !== "wip").length;
  const wipCount = projects.filter((p) => p.status === "wip").length;

  return (
    <section className="hero" id="top">
      <img
        className="hero__photo"
        src={profile.photo}
        alt={`Foto de ${profile.name}`}
        width="140"
        height="140"
      />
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
        <li><strong>{liveCount}</strong> desplegados</li>
        {wipCount > 0 && <li><strong>{wipCount}</strong> en desarrollo</li>}
      </ul>
    </section>
  );
}