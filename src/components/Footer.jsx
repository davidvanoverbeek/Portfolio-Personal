import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Hecho con React y Vite</p>
    </footer>
  );
}