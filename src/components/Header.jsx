import { profile } from "../data";

export default function Header() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__logo" aria-label="Inicio">
          <img src={profile.photo} alt={profile.name} width="40" height="40" />
        </a>
        <nav className="nav__links" aria-label="Principal">
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#skills">Skills</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>
  );
}