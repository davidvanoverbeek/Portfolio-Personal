import { profile } from "../data";
import useReveal from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section className="section reveal" id="sobre-mi" ref={ref}>
      <h2>Sobre mí</h2>
      <div className="about">
        {profile.about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  );
}