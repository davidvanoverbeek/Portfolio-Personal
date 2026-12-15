import fotoPerfil from "./assets/foto-perfil.png";
import mascotaImg from "./assets/gestor-mascotas.png";
import bodasImg from "./assets/gestor-bodas.png";
import weatherImg from "./assets/weather-app.png";
import trainerImg from "./assets/trainer-web.png";
import joyeriaImg from "./assets/joyeria-ecomerce.png";

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const SI = "https://cdn.simpleicons.org/";

// invert: true -> icono negro que se pasa a blanco sobre fondo oscuro
export const tech = {
  html: { name: "HTML5", url: "https://developer.mozilla.org/es/docs/Web/HTML", logo: `${DEV}html5/html5-original.svg` },
  css: { name: "CSS3", url: "https://developer.mozilla.org/es/docs/Web/CSS", logo: `${DEV}css3/css3-original.svg` },
  scss: { name: "Sass (SCSS)", url: "https://sass-lang.com", logo: `${DEV}sass/sass-original.svg` },
  tailwind: { name: "Tailwind CSS", url: "https://tailwindcss.com", logo: `${DEV}tailwindcss/tailwindcss-original.svg` },
  js: { name: "JavaScript", url: "https://developer.mozilla.org/es/docs/Web/JavaScript", logo: `${DEV}javascript/javascript-original.svg` },
  ts: { name: "TypeScript", url: "https://www.typescriptlang.org", logo: `${DEV}typescript/typescript-original.svg` },
  react: { name: "React", url: "https://react.dev", logo: `${DEV}react/react-original.svg` },
  angular: { name: "Angular", url: "https://angular.dev", logo: `${DEV}angular/angular-original.svg` },
  vite: { name: "Vite", url: "https://vite.dev", logo: `${DEV}vitejs/vitejs-original.svg` },
  node: { name: "Node.js", url: "https://nodejs.org", logo: `${DEV}nodejs/nodejs-original.svg` },
  express: { name: "Express", url: "https://expressjs.com", logo: `${DEV}express/express-original.svg`, invert: true },
  mongodb: { name: "MongoDB", url: "https://www.mongodb.com", logo: `${DEV}mongodb/mongodb-original.svg` },
  postgres: { name: "PostgreSQL", url: "https://www.postgresql.org", logo: `${DEV}postgresql/postgresql-original.svg` },
  prisma: { name: "Prisma", url: "https://www.prisma.io", logo: `${DEV}prisma/prisma-original.svg`, invert: true },
  neon: { name: "Neon", url: "https://neon.tech", logo: `${SI}neon/00E599` },
  git: { name: "Git", url: "https://git-scm.com", logo: `${DEV}git/git-original.svg` },
  github: { name: "GitHub", url: "https://github.com", logo: `${DEV}github/github-original.svg`, invert: true },
  cloudinary: { name: "Cloudinary", url: "https://cloudinary.com", logo: `${SI}cloudinary/3448C5` },
  vercel: { name: "Vercel", url: "https://vercel.com", logo: `${DEV}vercel/vercel-original.svg`, invert: true },
  netlify: { name: "Netlify", url: "https://www.netlify.com", logo: `${DEV}netlify/netlify-original.svg` },
  render: { name: "Render", url: "https://render.com", logo: `${SI}render/ffffff` },
};

export const profile = {
  photo: fotoPerfil,
  name: "David van Overbeek",
  role: "Desarrollador Web Full-Stack",
  tagline:
    "Construyo aplicaciones web completas, desde la interfaz hasta la base de datos, y las llevo a producción.",
  email: "davidvanoverbeekcrusells@gmail.com",
  github: "https://github.com/davidvanoverbeek",
  linkedin: "https://www.linkedin.com/in/davidantoniovanoverbeekcrusells/",
  about: [
    "Me gusta construir aplicaciones de principio a fin: diseño la interfaz, modelo los datos, monto la API y la despliego para que cualquiera pueda usarla.",
    "Trabajo con React y TypeScript en el front, Node y Express en el back, y tanto bases de datos NoSQL (MongoDB) como SQL (PostgreSQL con Prisma). Todo lo que ves aquí está en producción y con el código en GitHub.",
    "Busco prácticas o un primer puesto como desarrollador web donde seguir aprendiendo en equipo.",
  ],
};

export const skillGroups = [
  { group: "Frontend", items: ["html", "css", "scss","tailwind", "js", "ts", "react", "angular", "vite"] },
  { group: "Backend", items: ["node", "express", "prisma"] },
  { group: "Bases de datos", items: ["mongodb", "postgres", "neon"] },
  { group: "Herramientas y despliegue", items: ["git", "github", "cloudinary", "vercel", "netlify", "render"] },
];

// Habilidades sin logo: solo lo que puedas defender en una entrevista
export const abilities = [
  "Diseño de API REST",
  "CRUD completo front + back",
  "Modelado de datos (MongoDB y SQL)",
  "CSS responsive con metodología BEM",
  "Despliegue y puesta en producción",
];

// image: ruta absoluta dentro de /public, con extensión
export const projects = [
  {
    title: "Gestión de Mascotas",
    type: "Full-stack",
    description:
      "Aplicación para gestionar mascotas: vacunas, comidas y tratamientos especiales, con calendario CRUD.",
    stack: ["react", "vite", "js", "node", "express", "mongodb"],
    image: mascotaImg,
    live: "https://tfg-gestion-veterinaria.vercel.app",
    repo: "https://github.com/davidvanoverbeek/TFG-GestionVeterinaria",
  },
  {
    title: "Bodas",
    type: "Full-stack",
    description:
      "Plataforma para crear invitaciones de boda personalizadas, con CRUD de invitaciones e invitados, gestión de asistentes y configuración.",
    stack: ["react", "ts", "tailwind", "node", "express", "prisma", "neon"],
    image: bodasImg,
    live: "https://bodas-three-rose.vercel.app",
    repo: "https://github.com/davidvanoverbeek/Bodas",
  },
  {
    title: "Weather App",
    type: "Frontend",
    description:
      "Aplicación del tiempo con consumo de API externa, previsión por días y temas visuales dinámicos.",
    stack: ["vite", "js", "html", "css"],
    image: weatherImg,
    live: "https://itinerario-tiempo.netlify.app",
    repo: "https://github.com/davidvanoverbeek/Weather-App",
  },
  {
    title: "Alejandro Trainer",
    type: "Frontend",
    description:
      "Web de entrenador personal 100% HTML, CSS y JavaScript, totalmente responsive.",
    stack: ["html", "css", "js"],
    image: trainerImg,
    live: "https://alejandro-ortega.netlify.app",
    repo: "https://github.com/davidvanoverbeek/Alejandro-Ortega",
  },
  {
    title: "Joyeria E-comerce",
    type: "Full-stack",
    description:
      "Web app de E-comerce de Joyeria con uso de backend en Node y frontend en Angular.",
    stack: ["html", "scss", "ts", "angular", "node"],
    image: joyeriaImg,
    live: "",
    repo: "https://github.com/davidvanoverbeek/Joyeria-Ecomerce",
  }
];