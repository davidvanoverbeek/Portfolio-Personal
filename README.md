# Portfolio — David van Overbeek

Portfolio personal de desarrollador web full-stack. Muestra mis proyectos desplegados, las tecnologías que uso y cómo contactarme.

**Demo:** https://davidvanoverbeek.netlify.app

## Características

- Tarjetas de proyecto con captura, stack tecnológico y enlaces a la demo y al código.
- Cada tecnología lleva su logo y enlaza a su sitio oficial.
- Filtro de proyectos por tipo (Full-stack / Frontend).
- Los proyectos desplegados aparecen primero, y los que están en desarrollo llevan su propia etiqueta.
- Diseño responsive, oscuro, con animaciones de aparición al hacer scroll que respetan `prefers-reduced-motion`.
- Datos separados de la interfaz: para añadir o cambiar un proyecto solo se edita `src/data.js`.

## Stack

React · Vite · JavaScript · CSS (sin librerías de UI)

Los logos de las tecnologías se cargan desde las CDN de Devicon y Simple Icons.

## Proyectos destacados

| Proyecto | Tipo | Stack | Demo | Código |
|---|---|---|---|---|
| Gestión de Mascotas | Full-stack | React, Vite, Node, Express, MongoDB | [Ver demo](https://tfg-gestion-veterinaria.vercel.app) | [Repo](https://github.com/davidvanoverbeek/TFG-GestionVeterinaria) |
| Bodas | Full-stack | React, TypeScript, Tailwind, Node, Express, Prisma, Neon | [Ver demo](https://bodas-three-rose.vercel.app) | [Repo](https://github.com/davidvanoverbeek/Bodas) |
| Weather App | Frontend | Vite, JavaScript, HTML, CSS | [Ver demo](https://itinerario-tiempo.netlify.app) | [Repo](https://github.com/davidvanoverbeek/Weather-App) |
| Alejandro Trainer | Frontend | HTML, CSS, JavaScript | [Ver demo](https://alejandro-ortega.netlify.app) | [Repo](https://github.com/davidvanoverbeek/Alejandro-Ortega) |
| Joyería E-commerce | Full-stack | Angular, TypeScript, SCSS, Node | En desarrollo | [Repo](https://github.com/davidvanoverbeek/Joyeria-Ecomerce) |

## Estructura

```
src/
├── main.jsx
├── App.jsx
├── data.js            # perfil, tecnologías, habilidades y proyectos
├── index.css
├── assets/            # capturas de los proyectos
├── hooks/
│   └── useReveal.js   # animación al hacer scroll
└── components/
    ├── Header.jsx
    ├── Hero.jsx
    ├── Projects.jsx
    ├── ProjectCard.jsx
    ├── TechBadge.jsx
    ├── About.jsx
    ├── Skills.jsx
    ├── Contact.jsx
    └── Footer.jsx
```

## Desarrollo local

Requiere Node.js 18 o superior.

```bash
git clone https://github.com/davidvanoverbeek/Portfolio-Personal.git
cd Portfolio-Personal
npm install
npm run dev
```

La web queda en `http://localhost:5173`.

Para generar la versión de producción y probarla:

```bash
npm run build
npm run preview
```

## Cómo añadir un proyecto

1. Guarda la captura (1280×800, idealmente `.webp`) en `src/assets/` con nombre en minúsculas y sin espacios.
2. Impórtala arriba en `src/data.js`:
   ```js
   import miProyectoImg from "./assets/mi-proyecto.webp";
   ```
3. Añade el objeto al array `projects`:
   ```js
   {
     title: "Mi proyecto",
     type: "Full-stack",
     description: "Qué hace en una o dos frases.",
     stack: ["react", "node", "mongodb"],
     image: miProyectoImg,
     live: "https://...",
     repo: "https://github.com/...",
   },
   ```
4. Si usa una tecnología nueva, añádela al objeto `tech` de `src/data.js` con su logo y su enlace.

## Despliegue

Desplegado en Vercel con la configuración por defecto de Vite:

- Build command: `npm run build`
- Output directory: `dist`

## Contacto

- Email: davidvanoverbeekcrusells@gmail.com
- LinkedIn: https://www.linkedin.com/in/davidantoniovanoverbeekcrusells/
- GitHub: https://github.com/davidvanoverbeek