import { skillGroups, abilities } from "../data";
import TechBadge from "./TechBadge";
import useReveal from "../hooks/useReveal";

export default function Skills() {
  const ref = useReveal();

  return (
    <section className="section reveal" id="skills" ref={ref}>
      <h2>Tecnologías y habilidades</h2>
      <div className="skills-grid">
        {skillGroups.map((g) => (
          <div key={g.group}>
            <h3 className="skills-title">{g.group}</h3>
            <div className="techs">
              {g.items.map((id) => <TechBadge key={id} id={id} size="lg" />)}
            </div>
          </div>
        ))}
      </div>

      <h3 className="skills-title skills-title--spaced">Habilidades</h3>
      <ul className="abilities">
        {abilities.map((a) => <li key={a}>{a}</li>)}
      </ul>
    </section>
  );
}