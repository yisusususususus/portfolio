// =====================================================================
//  TUS DATOS Y PROYECTOS
//  Para añadir un proyecto: copia un bloque { ... } de PROYECTOS y cambia
//  los textos. "fecha" en formato AAAA-MM; la lista se ordena sola.
//  Guarda, haz commit y push y vuelve a publicar en Cloudflare.
// =====================================================================

const PERFIL = {
  nombre: "Jesús Manuel Fortuño",
  rol: "Desarrollador web · Técnico Superior DAW",
  ciudad: "L'Hospitalet de Llobregat, Barcelona",
  email: "jfortunoblanco@gmail.com",
  github: "https://github.com/yisusususususus",
  linkedin: "https://www.linkedin.com/in/jesus-manuel-fortu%C3%B1o-blanco-ab4b55281/",
};

const PROYECTOS = [
  { fecha: "2025-05", fechaFin: "", titulo: "Clon de Spotify", tipo: "Web · En equipo",
    descripcion: "Reproductor de música con álbumes y canciones, estado global con Pinia.",
    tecnologias: ["Vue", "Pinia", "JavaScript"],
    repo: "https://github.com/victormartin2/spotify", demo: "https://jesusfortuno-spotify.pages.dev" },
  { fecha: "2025-02", fechaFin: "2025-05", titulo: "Cocinando Juntos", tipo: "Proyecto final DAW · En equipo",
    descripcion: "Plataforma de recetas de seis países con panel de administración, área de usuario y multidioma. Desarrollo por sprints con Scrum.",
    tecnologias: ["JavaScript", "HTML", "CSS", "i18n", "Scrum"],
    repo: "https://github.com/yisusususususus/CocinandoJuntos", demo: "https://jesusfortuno-cocinando.pages.dev" },
  { fecha: "2024-12", fechaFin: "2025-05", titulo: "ZonaX", tipo: "Tienda online",
    descripcion: "Tienda con carrito, registro con verificación de email y panel de administración, con patrón MVC.",
    tecnologias: ["PHP", "MySQL", "MVC"],
    repo: "https://github.com/yisusususususus/ZonaX", demo: "" },
  { fecha: "2025-04", fechaFin: "", titulo: "Ejercicios en C", tipo: "Programación",
    descripcion: "Ejercicios de programación estructurada: tipos de datos, condicionales y bucles.",
    tecnologias: ["C"],
    repo: "https://github.com/yisusususususus/repositorio", demo: "" },
  { fecha: "2025-03", fechaFin: "2025-04", titulo: "El Rincón del Libro", tipo: "Tienda online · SPA",
    descripcion: "Librería online con catálogo, buscador, carrito, login y modo oscuro.",
    tecnologias: ["React", "Vite", "Tailwind", "Supabase"],
    repo: "https://github.com/yisusususususus/el-rincon-del-libroo", demo: "https://jesusfortuno-rincon.pages.dev" },
  { fecha: "2024-04", fechaFin: "2024-05", titulo: "Módulo Odoo: Biblioteca", tipo: "ERP",
    descripcion: "Gestión de libros, socios y préstamos: modelos en Python, vistas XML y permisos.",
    tecnologias: ["Odoo", "Python", "XML"],
    repo: "https://github.com/yisusususususus/odoo-biblioteca", demo: "" },
  { fecha: "2024-03", fechaFin: "2024-04", titulo: "Juego del Laberinto", tipo: "Videojuego · En pareja",
    descripcion: "Juego de consola que carga laberintos desde ficheros y guarda récords, con pruebas.",
    tecnologias: ["Java"],
    repo: "https://github.com/yisusususususus/laberint", demo: "" },
  { fecha: "2023-11", fechaFin: "2024-05", titulo: "Lenguajes de marcas", tipo: "Prácticas",
    descripcion: "Maquetación, formularios, XML, JSON, Regex y json-server en Docker.",
    tecnologias: ["HTML", "CSS", "XML", "JSON", "Docker"],
    repo: "https://github.com/JesusFortunyo/Llenguatges-de-marques", demo: "https://jesusfortuno-marcas.pages.dev" },
  { fecha: "2023-10", fechaFin: "2024-05", titulo: "+200 ejercicios de Java", tipo: "Programación",
    descripcion: "De fundamentos a POO: control de flujo, cadenas, recursividad, clases, excepciones y tests. Más de 100 commits.",
    tecnologias: ["Java", "POO", "Git"],
    repo: "https://github.com/yisusususususus/introprg", demo: "" },
  { fecha: "2023-03", fechaFin: "", titulo: "Script LDAP desde base de datos", tipo: "Sistemas",
    descripcion: "Genera ficheros LDIF para importar usuarios y sucursales en LDAP.",
    tecnologias: ["Bash", "LDAP", "Linux"],
    repo: "https://github.com/yisusususususus/script-ldap-bdd", demo: "" },
  { fecha: "2023-02", fechaFin: "", titulo: "NeverTheLess", tipo: "Videojuego · Novela visual",
    descripcion: "Historia por días en la que las decisiones del jugador cambian los diálogos.",
    tecnologias: ["Python", "Pygame"],
    repo: "https://github.com/yisusususususus/NeverTheLess", demo: "https://jesusfortuno.pages.dev/juego/" },
];

const HABILIDADES = [
  { grupo: "Frontend", items: ["React", "Vue", "JavaScript", "HTML", "CSS", "Tailwind", "Bootstrap"] },
  { grupo: "Backend y datos", items: ["Java", "Python", "PHP", "C", "Odoo", "MySQL", "MongoDB", "Supabase"] },
  { grupo: "Herramientas", items: ["Git", "Docker", "WordPress", "Vite", "Canva", "Photoshop"] },
  { grupo: "Sistemas", items: ["Linux", "Windows", "Redes", "Bash", "Soporte técnico"] },
  { grupo: "Marketing", items: ["SEO", "Google Analytics", "Google Ads", "Redes sociales"] },
];

const TRAYECTORIA = [
  { fecha: "Ene – Sep 2026", titulo: "Administrador de webs", lugar: "Accesos Nordeste S.L.",
    texto: "Web corporativa, SEO, Google Analytics y redes sociales." },
  { fecha: "Ago 2025 – Ene 2026", titulo: "Asistente de tienda", lugar: "McDonald's",
    texto: "Atención al cliente y trabajo en equipo." },
  { fecha: "Jun – Dic 2025", titulo: "Administrador de webs", lugar: "Reset Soluciones S.L.U.",
    texto: "Mantenimiento de webs de clientes y soporte técnico." },
  { fecha: "Jul 2023 – Jun 2024", titulo: "Asistente de tienda", lugar: "Domino's Pizza",
    texto: "Atención al cliente y preparación de pedidos." },
];

const FORMACION = [
  { fecha: "2023 – 2026", titulo: "CFGS Desarrollo de Aplicaciones Web (DAW)", lugar: "Centre d'Estudis Roca" },
  { fecha: "2021 – 2023", titulo: "CFGM Sistemas Microinformáticos y Redes (SMR)", lugar: "Institut Escola del Treball" },
];

// Webs reales en las que he trabajado (pueden haber cambiado desde que me fui)
const WEBS_EMPRESA = [
  { empresa: "Accesos Nordeste S.L.", fecha: "Ene – Sep 2026", rol: "Administrador de webs",
    texto: "Gestión, actualización y SEO de la red de webs de la empresa de persianas y puertas metálicas. La mayoría están hechas con WordPress y algunas con código a medida.",
    tecnologias: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "SEO", "Google Analytics"],
    mas: "Además de estas, trabajé en más webs de la empresa que no aparecen aquí.",
    webs: [
      { nombre: "Accesos Nordeste", url: "https://accesosnordeste.es/", desc: "Web corporativa" },
      { nombre: "Puertas Enrollables Garros", url: "https://puertasenrollablesgarros.com/", desc: "Puertas enrollables" },
      { nombre: "Persianas Metálicas Ribera", url: "https://persianasmetalicasribera.com/", desc: "Reparación 24 h" },
      { nombre: "Persianas de Local Barcelona", url: "https://persianasdelocalbarcelona.es/", desc: "Persianas de local" },
      { nombre: "Reparación de Persianas de Local", url: "https://reparaciondepersianasdelocal.es/", desc: "Reparación" },
      { nombre: "Persianas Metálicas de Local", url: "https://persianasmetalicasdelocal.es/", desc: "Persianas metálicas" },
      { nombre: "Automatización Puertas Enrollables", url: "https://automatizacionpuertasenrollables.es/", desc: "Motorización" },
      { nombre: "Enrollables Pro", url: "https://enrollablespro.es/", desc: "Instalación y reparación" },
    ] },
  { empresa: "Reset Soluciones S.L.U.", fecha: "Jun – Dic 2025", rol: "Administrador de webs",
    texto: "Mantenimiento y actualización de webs de clientes, hechas con WordPress.",
    tecnologias: ["WordPress", "SEO", "Soporte técnico"],
    webs: [
      { nombre: "Hanspeter", url: "https://hanspeter.es/", desc: "Tienda de flores y plantas artificiales" },
    ] },
];
