import { profile } from "../data";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();

  return (
    <section className="section contact reveal" id="contacto" ref={ref}>
      <h2>¿Hablamos?</h2>
      <p>Estoy abierto a prácticas y oportunidades como desarrollador web.</p>
      <div className="hero__cta">
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  );
}