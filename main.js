const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ext = (href, txt, cls = "") => `<a href="${esc(href)}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ""}>${txt}</a>`;

// Fechas
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const mes = (f) => { const [a, m] = f.split("-"); return `${MESES[+m - 1]} ${a}`; };
const rango = (p) => (p.fechaFin ? `${mes(p.fecha)} – ${mes(p.fechaFin)}` : mes(p.fecha));

// Barra lateral
$("#contacto-lateral").innerHTML = [
  `<li><span>Email</span><a href="mailto:${esc(PERFIL.email)}">${esc(PERFIL.email)}</a></li>`,
  `<li><span>GitHub</span>${ext(PERFIL.github, esc(PERFIL.github.replace("https://github.com/", "@")))}</li>`,
  PERFIL.linkedin ? `<li><span>LinkedIn</span>${ext(PERFIL.linkedin, "Ver perfil")}</li>` : "",
  `<li><span>Ubicación</span>${esc(PERFIL.ciudad)}</li>`,
].join("");
$("#link-github").href = PERFIL.github;
$("#anio").textContent = new Date().getFullYear();

// Categoría de cada proyecto (para los filtros)
const CATEGORIA = (p) => {
  const t = (p.tipo + " " + p.tecnologias.join(" ")).toLowerCase();
  if (t.includes("videojuego")) return "juegos";
  if (/web|tienda|react|vue|php|html/.test(t)) return "web";
  return "programacion";
};
const FILTROS = [
  ["todos", "Todos"], ["demo", "Con demo"], ["web", "Web"], ["juegos", "Juegos"], ["programacion", "Programación y sistemas"],
];

// Proyectos (más recientes primero)
const ordenados = [...PROYECTOS].sort((a, b) => (b.fechaFin || b.fecha).localeCompare(a.fechaFin || a.fecha));
$("#lista-proyectos").innerHTML = ordenados.map((p) => `
  <article class="fila-proyecto" data-cat="${CATEGORIA(p)}" data-demo="${p.demo ? "si" : "no"}">
    <span class="fecha">${rango(p)}</span>
    <div class="proyecto-texto">
      <h3>${esc(p.titulo)} <span class="tipo">${esc(p.tipo)}</span></h3>
      <p>${esc(p.descripcion)}</p>
      <p class="tecnologias">${p.tecnologias.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
    </div>
    <div class="acciones">
      ${p.demo ? ext(p.demo, "Probar demo", "boton rojo") : ""}
      ${p.repo ? ext(p.repo, "Código", "boton") : ""}
    </div>
  </article>`).join("");

const contar = (k) => ordenados.filter((p) => k === "todos" || (k === "demo" ? p.demo : CATEGORIA(p) === k)).length;
$("#filtros").innerHTML = FILTROS.map(([k, t], i) =>
  `<button type="button" data-filtro="${k}" class="${i === 0 ? "activo" : ""}">${t} <span>${contar(k)}</span></button>`).join("");
$("#filtros").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const k = b.dataset.filtro;
  document.querySelectorAll("#filtros button").forEach((x) => x.classList.toggle("activo", x === b));
  document.querySelectorAll(".fila-proyecto").forEach((f) => {
    const ver = k === "todos" || (k === "demo" ? f.dataset.demo === "si" : f.dataset.cat === k);
    f.hidden = !ver;
  });
});

// Webs de empresa
$("#lista-webs").innerHTML = WEBS_EMPRESA.map((e) => `
  <div class="panel empresa">
    <div class="empresa-cabeza">
      <div>
        <h3>${esc(e.empresa)}</h3>
        <p class="tipo">${esc(e.rol)} · ${esc(e.texto)}</p>
      </div>
      <span class="fecha">${esc(e.fecha)}</span>
    </div>
    ${e.tecnologias ? `<p class="tecnologias">${e.tecnologias.map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : ""}
    <ul class="webs">${e.webs.map((w) => `
      <li>${ext(w.url, `<span class="dominio">${esc(w.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</span><span class="desc">${esc(w.desc)}</span><span class="flecha">↗</span>`)}</li>`).join("")}
    </ul>
    ${e.mas ? `<p class="mas-webs">+ ${esc(e.mas)}</p>` : ""}
  </div>`).join("");

// Experiencia y formación
const fila = (t) => `
  <div class="fila-tray">
    <span class="fecha">${esc(t.fecha)}</span>
    <div>
      <h3>${esc(t.titulo)}</h3>
      <p class="tipo">${esc(t.lugar)}</p>
      ${t.texto ? `<p>${esc(t.texto)}</p>` : ""}
    </div>
  </div>`;
$("#lista-trayectoria").innerHTML = `<h4>Experiencia</h4>` + TRAYECTORIA.map(fila).join("");
$("#lista-formacion").innerHTML = `<h4>Formación</h4>` + FORMACION.map(fila).join("");

// Conocimientos
$("#lista-habilidades").innerHTML = HABILIDADES.map((h) => `
  <div class="grupo">
    <h3>${esc(h.grupo)}</h3>
    <ul>${h.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  </div>`).join("");

// Marcar en el menú la sección visible
const enlaces = [...document.querySelectorAll("#menu a")];
const obs = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) enlaces.forEach((a) => a.classList.toggle("actual", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach((s) => obs.observe(s));
