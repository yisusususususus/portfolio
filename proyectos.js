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
  {
    titulo: "ZonaX",
    tipo: "Tienda online · PHP",
    descripcion:
      "Tienda online completa en PHP con catálogo por categorías, productos destacados, carrito de compra y área de cliente, organizada con el patrón Modelo-Vista-Controlador.",
    puntos: [
      "Registro con verificación de email, inicio de sesión y recuperación de contraseña",
      "Panel de administración para gestionar productos, usuarios y ver estadísticas",
      "Base de datos MySQL con capa de modelos separada de los controladores",
    ],
    tecnologias: ["PHP", "MySQL", "MVC", "JavaScript", "HTML", "CSS"],
    imagen: "assets/tienda.svg",
    repo: "https://github.com/jesusfortuno/ZonaX",
    demo: "",
  },
  {
    titulo: "Ejercicios en C",
    tipo: "Programación · Fundamentos",
    descripcion:
      "Colección de ejercicios de programación estructurada en C: tipos de datos, operadores, condicionales y bucles.",
    puntos: [
      "Cinco ejercicios organizados por carpetas, uno por commit",
      "Base de lógica de programación y gestión de memoria",
    ],
    tecnologias: ["C", "Git"],
    imagen: "assets/c.svg",
    repo: "https://github.com/jesusfortuno/repositorio",
    demo: "",
  },
];

const HABILIDADES = [
  { grupo: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Vite"] },
  { grupo: "Backend y datos", items: ["Java", "Python", "PHP", "C", "MySQL", "MongoDB", "Supabase", "JSON / XML"] },
  { grupo: "Herramientas", items: ["Git y GitHub", "Docker", "WordPress", "Canva", "Photoshop", "Excel"] },
  { grupo: "Sistemas y redes", items: ["Windows", "Linux", "Redes y routers", "Montaje de PC", "Soporte técnico"] },
  { grupo: "Marketing digital", items: ["SEO", "Google Analytics", "Google Ads", "Redes sociales"] },
];

const TRAYECTORIA = [
  { fecha: "2026", titulo: "Administrador de webs", lugar: "Accesos Nordeste, S.L.",
    texto: "Web corporativa con WordPress, SEO, campañas de Google Ads y redes sociales." },
  { fecha: "2023 – 2026", titulo: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)", lugar: "Centre d'Estudis Roca",
    texto: "Desarrollo web full stack, bases de datos y despliegue de aplicaciones." },
  { fecha: "2025", titulo: "Administrador web", lugar: "Reset Soluciones, S.L.U.",
    texto: "Mantenimiento, actualización y funcionamiento de sitios web." },
  { fecha: "2021 – 2023", titulo: "Técnico en Sistemas Microinformáticos y Redes (SMR)", lugar: "Institut Escola del Treball de Barcelona",
    texto: "Montaje y mantenimiento de equipos, sistemas operativos y redes locales." },
];
