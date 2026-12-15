import { tech } from "../data";

export default function TechBadge({ id, size = "sm" }) {
  const t = tech[id];
  if (!t) return null;

  return (
    <a
      className={`tech tech--${size}`}
      href={t.url}
      target="_blank"
      rel="noreferrer"
      title={`${t.name} – sitio oficial`}
    >
      <img
        src={t.logo}
        alt=""
        loading="lazy"
        className={t.invert ? "invert" : ""}
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <span>{t.name}</span>
    </a>
  );
}