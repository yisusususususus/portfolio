const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ext = (href, txt, cls = "") => `<a href="${esc(href)}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ""}>${txt}</a>`;

// Fechas
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const mes = (f) => { const [a, m] = f.split("-"); return `${MESES[+m - 1]} ${a}`; };
const rango = (p) => (p.fechaFin ? `${mes(p.fecha)} – ${mes(p.fechaFin)}` : mes(p.fecha));
const dos = (n) => String(n).padStart(2, "0");

// Presentación
const totalWebs = WEBS_EMPRESA.reduce((n, e) => n + e.webs.length, 0);
const conDemo = PROYECTOS.filter((p) => p.demo).length;
$("#boton-email").href = "mailto:" + PERFIL.email;
$("#link-github").href = PERFIL.github;
$("#anio").textContent = new Date().getFullYear();
$("#cifras").innerHTML = [
  [PROYECTOS.length, "proyectos"],
  [conDemo, "demos en vivo"],
  [totalWebs, "webs de empresa"],
  [WEBS_EMPRESA.length, "empresas"],
].map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("");
$("#n-proyectos").textContent = `(${dos(PROYECTOS.length)})`;
$("#n-webs").textContent = `(${dos(totalWebs)})`;

// Proyectos (más recientes primero)
const ordenados = [...PROYECTOS].sort((a, b) => (b.fechaFin || b.fecha).localeCompare(a.fechaFin || a.fecha));
$("#lista-proyectos").innerHTML = ordenados.map((p) => `
  <article class="proyecto${p.demo ? " con-demo" : ""}">
    <div class="proyecto-meta">
      <span class="fecha">${rango(p)}</span>
      ${p.demo ? `<span class="sello">Demo</span>` : ""}
    </div>
    <h3>${esc(p.titulo)}</h3>
    <p class="tipo">${esc(p.tipo)}</p>
    <p class="desc">${esc(p.descripcion)}</p>
    <ul class="tecnologias">${p.tecnologias.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <p class="enlaces">
      ${p.demo ? ext(p.demo, "Probar demo ↗", "enlace-demo") : ""}
      ${p.repo ? ext(p.repo, "Código ↗") : ""}
    </p>
  </article>`).join("");

// Webs de empresa
$("#lista-webs").innerHTML = WEBS_EMPRESA.map((e) => `
  <div class="empresa">
    <div class="empresa-cabeza">
      <div>
        <h3>${esc(e.empresa)}</h3>
        <p class="tipo">${esc(e.rol)} · ${esc(e.texto)}</p>
      </div>
      <span class="fecha">${esc(e.fecha)}</span>
    </div>
    <ul class="webs">${e.webs.map((w) => `
      <li>${ext(w.url, `<strong>${esc(w.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</strong><span>${esc(w.desc)}</span>`)}</li>`).join("")}
    </ul>
  </div>`).join("");

// Experiencia y formación
const fila = (t) => `
  <li>
    <span class="fecha">${esc(t.fecha)}</span>
    <h3>${esc(t.titulo)}</h3>
    <p class="tipo">${esc(t.lugar)}</p>
    ${t.texto ? `<p>${esc(t.texto)}</p>` : ""}
  </li>`;
$("#lista-trayectoria").innerHTML = TRAYECTORIA.map(fila).join("");
$("#lista-formacion").innerHTML = FORMACION.map(fila).join("");

// Conocimientos
$("#lista-habilidades").innerHTML = HABILIDADES.map((h) =>
  `<dt>${esc(h.grupo)}</dt><dd>${h.items.map(esc).join(" / ")}</dd>`).join("");

// Contacto
$("#contacto-email").href = "mailto:" + PERFIL.email;
$("#contacto-email").textContent = PERFIL.email;
$("#contacto-links").innerHTML = [
  ext(PERFIL.github, "GitHub ↗"),
  PERFIL.linkedin ? ext(PERFIL.linkedin, "LinkedIn ↗") : "",
  `<span>${esc(PERFIL.ciudad)}</span>`,
].filter(Boolean).join("");
