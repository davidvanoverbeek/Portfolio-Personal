import { useMemo, useState } from "react";
import { projects } from "../data";
import ProjectCard from "./ProjectCard";
import useReveal from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();
  const [filter, setFilter] = useState("Todos");
  const types = ["Todos", ...new Set(projects.map((p) => p.type))];

  const visible = useMemo(
    () =>
      projects
        .filter((p) => filter === "Todos" || p.type === filter)
        .sort((a, b) => Number(Boolean(b.live)) - Number(Boolean(a.live))),
    [filter]
  );

  return (
    <section className="section reveal" id="proyectos" ref={ref}>
      <h2>Proyectos</h2>
      <p className="section__lead">
        Todos desplegados y con el código abierto. Haz clic en la captura para verlos en vivo.
      </p>
      <div className="filters" role="group" aria-label="Filtrar proyectos">
        {types.map((t) => (
          <button
            key={t}
            className={`filter ${filter === t ? "filter--active" : ""}`}
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid">
        {visible.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </section>
  );
}