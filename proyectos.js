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
  github: "https://github.com/yisusususususus",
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
    repo: "https://github.com/yisusususususus/el-rincon-del-libroo",
    demo: "https://jesusfortuno-rincon.pages.dev",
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
      "Desarrollo por sprints con ramas por historia de usuario (repositorio de equipo: github.com/victormartin2/EjemploGit)",
    ],
    tecnologias: ["JavaScript", "HTML", "CSS", "i18n", "Scrum"],
    imagen: "assets/cocinando.jpg",
    repo: "https://github.com/yisusususususus/CocinandoJuntos",
    demo: "https://jesusfortuno-cocinando.pages.dev",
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
    repo: "https://github.com/yisusususususus/ZonaX",
    demo: "",
  },
  {
    titulo: "Clon de Spotify",
    tipo: "Aplicación web · En equipo",
    descripcion:
      "Reproductor de música inspirado en Spotify, desarrollado en equipo con Vue. Muestra álbumes y canciones y permite reproducir música desde el navegador.",
    puntos: [
      "Interfaz por componentes con Vue",
      "Estado global de álbumes y canciones con Pinia",
      "Trabajo colaborativo con Git y ramas",
    ],
    tecnologias: ["Vue", "Pinia", "JavaScript", "CSS", "Git"],
    imagen: "assets/spotify.svg",
    repo: "https://github.com/victormartin2/spotify",
    demo: "https://jesusfortuno-spotify.pages.dev",
  },
  {
    titulo: "NeverTheLess",
    tipo: "Videojuego · Novela visual",
    descripcion:
      "Novela visual interactiva en Python: la historia avanza por días y las decisiones del jugador cambian los diálogos y el desarrollo de la historia.",
    puntos: [
      "Menú principal, sistema de diálogos y elecciones A/B",
      "Escenas y fondos que cambian según el día, con créditos finales",
      "Código organizado en módulos (diálogos, personajes, escenas, botones)",
    ],
    tecnologias: ["Python", "Pygame"],
    imagen: "assets/juego.svg",
    repo: "https://github.com/yisusususususus/NeverTheLess",
    demo: "https://jesusfortuno.pages.dev/juego/",
  },
  {
    titulo: "Módulo Odoo: Biblioteca",
    tipo: "ERP · Odoo",
    descripcion:
      "Módulo para el ERP Odoo que gestiona una biblioteca: catálogo de libros con ISBN y autor, socios y préstamos.",
    puntos: [
      "Modelos en Python para libros, socios y préstamos",
      "Vistas y menús en XML",
      "Permisos de acceso por modelo",
    ],
    tecnologias: ["Odoo", "Python", "XML"],
    imagen: "assets/odoo.svg",
    repo: "https://github.com/yisusususususus/odoo-biblioteca",
    demo: "",
  },
  {
    titulo: "Script LDAP desde base de datos",
    tipo: "Sistemas · Bash",
    descripcion:
      "Script en Bash que genera ficheros LDIF para importar usuarios y sucursales en un directorio LDAP a partir de una base de datos.",
    puntos: [
      "Extracción, ordenación y eliminación de duplicados con cat, sort y uniq",
      "Generación automática de ficheros LDIF",
    ],
    tecnologias: ["Bash", "LDAP", "Linux"],
    imagen: "assets/ldap.svg",
    repo: "https://github.com/yisusususususus/script-ldap-bdd",
    demo: "",
  },
  {
    titulo: "Juego del Laberinto",
    tipo: "Videojuego · Java · En pareja",
    descripcion:
      "Juego de laberinto en Java para consola, desarrollado en pareja y documentado. Carga los laberintos desde ficheros y guarda un registro de récords.",
    puntos: [
      "Lectura de laberintos desde ficheros .dat y récords en fichero de texto",
      "Utilidades propias para el tratamiento de cadenas",
      "Pruebas con ficheros de entrada y salida esperada",
    ],
    tecnologias: ["Java", "Ficheros", "Testing"],
    imagen: "assets/laberinto.svg",
    repo: "https://github.com/yisusususususus/laberint",
    demo: "",
  },
  {
    titulo: "Programación en Java: +200 ejercicios",
    tipo: "Programación · Fundamentos y POO",
    descripcion:
      "Más de 200 ejercicios de Java del ciclo, ordenados por temas: desde operadores y bucles hasta programación orientada a objetos, excepciones, ficheros CSV y tests.",
    puntos: [
      "Estructuras de control, cadenas, recursividad y modularidad",
      "Clases, encapsulación, constructores y documentación",
      "Más de 100 commits: control de versiones desde el primer día",
    ],
    tecnologias: ["Java", "POO", "Git", "Bash"],
    imagen: "assets/java.svg",
    repo: "https://github.com/yisusususususus/introprg",
    demo: "",
  },
  {
    titulo: "Prácticas de lenguajes de marcas",
    tipo: "Web · HTML, XML y JSON",
    descripcion:
      "Prácticas del módulo de lenguajes de marcas: maquetación con HTML y CSS, formularios y tablas, XML y JSON, expresiones regulares y servicios en Docker.",
    puntos: [
      "Formularios, tablas y posicionamiento con CSS",
      "API de prueba con json-server desplegada en Docker",
      "Bases de datos en contenedores Docker",
    ],
    tecnologias: ["HTML", "CSS", "XML", "JSON", "Docker", "Regex"],
    imagen: "assets/marcas.svg",
    repo: "https://github.com/JesusFortunyo/Llenguatges-de-marques",
    demo: "https://jesusfortuno-marcas.pages.dev",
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
    repo: "https://github.com/yisusususususus/repositorio",
    demo: "",
  },
];

const HABILIDADES = [
  { grupo: "Frontend", items: ["React", "Vue", "JavaScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Vite"] },
  { grupo: "Backend y datos", items: ["Java", "Python", "PHP", "C", "Odoo", "MySQL", "MongoDB", "Supabase", "JSON / XML"] },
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
