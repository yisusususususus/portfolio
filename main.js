const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ext = (href, txt) => `<a href="${esc(href)}" target="_blank" rel="noopener">${txt}</a>`;

// Presentación
$("#nombre").textContent = "Jesús Manuel Fortuño Blanco";
$("#rol").textContent = "Desarrollador web";
$("#datos").textContent = PERFIL.ciudad;
$("#boton-email").href = "mailto:" + PERFIL.email;
$("#link-github").href = PERFIL.github;
$("#anio").textContent = new Date().getFullYear();

// Fechas
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const mes = (f) => { const [a, m] = f.split("-"); return `${MESES[+m - 1]} ${a}`; };
const rango = (p) => (p.fechaFin ? `${mes(p.fecha)} – ${mes(p.fechaFin)}` : mes(p.fecha));

// Proyectos (más recientes primero)
const ordenados = [...PROYECTOS].sort((a, b) => (b.fechaFin || b.fecha).localeCompare(a.fechaFin || a.fecha));
$("#lista-proyectos").innerHTML = ordenados.map((p) => `
  <article class="proyecto">
    <div class="proyecto-cabeza">
      <h3>${esc(p.titulo)}</h3>
      <span class="fecha">${rango(p)}</span>
    </div>
    <p class="tipo">${esc(p.tipo)}</p>
    <p>${esc(p.descripcion)}</p>
    <p class="tecnologias">${p.tecnologias.map(esc).join(", ")}</p>
    <p class="enlaces">
      ${p.demo ? ext(p.demo, "Ver demo") : ""}
      ${p.repo ? ext(p.repo, "Código en GitHub") : ""}
    </p>
  </article>`).join("");

// Webs de empresa
$("#lista-webs").innerHTML = WEBS_EMPRESA.map((e) => `
  <div class="empresa">
    <div class="proyecto-cabeza">
      <h3>${esc(e.empresa)}</h3>
      <span class="fecha">${esc(e.fecha)}</span>
    </div>
    <p class="tipo">${esc(e.rol)}</p>
    <p>${esc(e.texto)}</p>
    <ul class="webs">${e.webs.map((w) => `
      <li>${ext(w.url, esc(w.url.replace(/^https?:\/\//, "").replace(/\/$/, "")))} <span>${esc(w.desc)}</span></li>`).join("")}
    </ul>
  </div>`).join("");

// Experiencia y formación
const fila = (t) => `
  <li>
    <span class="fecha">${esc(t.fecha)}</span>
    <div>
      <h3>${esc(t.titulo)}</h3>
      <p class="tipo">${esc(t.lugar)}</p>
      ${t.texto ? `<p>${esc(t.texto)}</p>` : ""}
    </div>
  </li>`;
$("#lista-trayectoria").innerHTML = TRAYECTORIA.map(fila).join("");
$("#lista-formacion").innerHTML = FORMACION.map(fila).join("");

// Conocimientos
$("#lista-habilidades").innerHTML = HABILIDADES.map((h) =>
  `<dt>${esc(h.grupo)}</dt><dd>${h.items.map(esc).join(", ")}</dd>`).join("");

// Contacto
$("#lista-contacto").innerHTML = [
  `<li><span>Email</span><a href="mailto:${esc(PERFIL.email)}">${esc(PERFIL.email)}</a></li>`,
  `<li><span>GitHub</span>${ext(PERFIL.github, esc(PERFIL.github.replace("https://", "")))}</li>`,
  PERFIL.linkedin ? `<li><span>LinkedIn</span>${ext(PERFIL.linkedin, "Perfil de LinkedIn")}</li>` : "",
  `<li><span>Ubicación</span>${esc(PERFIL.ciudad)}</li>`,
].join("");
