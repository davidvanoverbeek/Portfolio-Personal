import { useState } from "react";
import TechBadge from "./TechBadge";

export default function ProjectCard({ project }) {
  const { title, type, description, stack, image, live, repo } = project;
  const [broken, setBroken] = useState(false);

  const media = (
    <div className="card__media">
      {image && !broken ? (
        <img
          src={image}
          alt={`Captura de ${title}`}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <div className="card__placeholder">{title}</div>
      )}
      {live && <span className="badge badge--float"><i /> En producción</span>}
    </div>
  );

  return (
    <article className={`card ${live ? "card--live" : ""}`}>
      {live ? (
        <a href={live} target="_blank" rel="noreferrer" aria-label={`Abrir ${title}`}>
          {media}
        </a>
      ) : (
        media
      )}

      <div className="card__body">
        <span className="tag">{type}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="techs">
          {stack.map((id) => <TechBadge key={id} id={id} />)}
        </div>
        <div className="card__actions">
          {live && (
            <a className="btn btn--primary btn--sm" href={live} target="_blank" rel="noreferrer">
              Ver demo
            </a>
          )}
          {repo && (
            <a className="btn btn--sm" href={repo} target="_blank" rel="noreferrer">
              Código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}