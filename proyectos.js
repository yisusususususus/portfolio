// =====================================================================
//  TUS DATOS Y PROYECTOS
//  Para añadir un proyecto nuevo: copia uno de los bloques { ... },
//  pégalo al principio de la lista PROYECTOS y cambia los textos.
//  Guarda, haz commit y push: Cloudflare actualiza la web solo.
// =====================================================================

const PERFIL = {
  nombre: "Jesús Manuel Fortuño",
  rol: "Desarrollador Full Stack",
  ciudad: "L'Hospitalet de Llobregat, Barcelona",
  email: "jfortunoblanco@gmail.com",
  github: "https://github.com/jesusfortuno",
  linkedin: "", // pega aquí la URL de tu LinkedIn y aparecerá el botón
};

const PROYECTOS = [
  {
    titulo: "El Rincón del Libro",
    tipo: "Tienda online · SPA",
    descripcion:
      "Librería online con catálogo de libros, cómics, manga y audiolibros. Incluye carrito de compra, registro e inicio de sesión, buscador, página de eventos, proceso de pago y modo oscuro.",
    puntos: [
      "Arquitectura por componentes, páginas y layouts con React Router",
      "Estado global del carrito y del tema con Context API",
      "Autenticación y base de datos con Supabase",
    ],
    tecnologias: ["React", "Vite", "React Router", "Tailwind CSS", "Supabase"],
    imagen: "assets/rincon.jpg",
    repo: "https://github.com/jesusfortuno/el-rincon-del-libroo",
    demo: "",
  },
  {
    titulo: "Cocinando Juntos",
    tipo: "Proyecto final DAW · En equipo",
    descripcion:
      "Plataforma de recetas de seis países (España, Italia, Francia, Japón, China y Venezuela) desarrollada en equipo con metodología ágil por historias de usuario.",
    puntos: [
      "Panel de administración: gestión de usuarios, recetas, comentarios y estadísticas",
      "Página de usuario con recetas guardadas y cambio de contraseña",
      "Web multidioma, navegación por comida y dificultad, diseño responsive",
    ],
    tecnologias: ["JavaScript", "HTML", "CSS", "i18n", "Scrum"],
    imagen: "assets/cocinando.jpg",
    repo: "https://github.com/jesusfortuno/CocinandoJuntos",
    demo: "",
  },
];

const HABILIDADES = [
  { grupo: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite"] },
  { grupo: "Backend y datos", items: ["Java", "Python", "PHP", "C", "MySQL", "Supabase", "JSON / XML"] },
  { grupo: "Herramientas", items: ["Git y GitHub", "Docker", "WordPress", "Montaje de PC"] },
  { grupo: "Marketing digital", items: ["SEO", "Google Ads", "Redes sociales"] },
];

const TRAYECTORIA = [
  { fecha: "2026", titulo: "Responsable de marketing digital", lugar: "Accesos Nordeste, S.L.",
    texto: "Web corporativa con WordPress, SEO, campañas de Google Ads y redes sociales." },
  { fecha: "2023 – 2026", titulo: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)", lugar: "Centre d'Estudis Roca",
    texto: "Desarrollo web full stack, bases de datos y despliegue de aplicaciones." },
  { fecha: "2025", titulo: "Administrador web", lugar: "Reset Soluciones, S.L.U.",
    texto: "Mantenimiento, actualización y funcionamiento de sitios web." },
  { fecha: "2021 – 2023", titulo: "Ciclo Formativo de Grado Medio", lugar: "Institut Escola del Treball de Barcelona",
    texto: "Base técnica en informática, sistemas y montaje de equipos." },
];
