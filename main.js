const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ICONOS = {
  github: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
  web: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
};

// Datos del perfil
$("#nombre").textContent = PERFIL.nombre;
$("#ciudad").textContent = "📍 " + PERFIL.ciudad;
$("#link-github").href = PERFIL.github;
$("#link-email").href = "mailto:" + PERFIL.email;
$("#link-email").innerHTML = ICONOS.mail + " " + esc(PERFIL.email);
$("#anio").textContent = new Date().getFullYear();
$("#redes").innerHTML =
  `<a href="${esc(PERFIL.github)}" target="_blank" rel="noopener">${ICONOS.github} GitHub</a>` +
  (PERFIL.linkedin ? `<a href="${esc(PERFIL.linkedin)}" target="_blank" rel="noopener">${ICONOS.linkedin} LinkedIn</a>` : "");

// Fechas
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const mes = (f) => { const [a, m] = f.split("-"); return `${MESES[+m - 1]} ${a}`; };
const rango = (p) => (p.fechaFin ? `${mes(p.fecha)} – ${mes(p.fechaFin)}` : mes(p.fecha));

// Proyectos (más recientes primero)
const ordenados = [...PROYECTOS].sort((a, b) => (b.fechaFin || b.fecha).localeCompare(a.fechaFin || a.fecha));
$("#lista-proyectos").innerHTML = ordenados.map((p, i) => `
  <article class="proyecto revelar" style="--i:${i % 2}">
    <div class="cabeza">
      <span class="tipo">${esc(p.tipo)}</span>
      <span class="fecha">${rango(p)}</span>
    </div>
    <h3>${esc(p.titulo)}</h3>
    <p>${esc(p.descripcion)}</p>
    <div class="tags">${p.tecnologias.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="enlaces">
      ${p.demo ? `<a class="demo" href="${esc(p.demo)}" target="_blank" rel="noopener">${ICONOS.web} Ver demo</a>` : ""}
      ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${ICONOS.github} Código</a>` : ""}
    </div>
  </article>`).join("");

// Webs de empresa
$("#lista-webs").innerHTML = WEBS_EMPRESA.map((e) => `
  <div class="empresa revelar">
    <div class="cabeza">
      <h3>${esc(e.empresa)}</h3>
      <span class="fecha">${esc(e.fecha)}</span>
    </div>
    <p class="empresa-texto">${esc(e.rol)} · ${esc(e.texto)}</p>
    <ul class="webs">${e.webs.map((w) => `
      <li><a href="${esc(w.url)}" target="_blank" rel="noopener">
        <span class="web-nombre">${esc(w.nombre)} ${ICONOS.web}</span>
        <span class="web-url">${esc(w.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</span>
      </a></li>`).join("")}
    </ul>
  </div>`).join("");

// Habilidades
$("#lista-habilidades").innerHTML = HABILIDADES.map((h) => `
  <div class="grupo revelar">
    <h3>${esc(h.grupo)}</h3>
    <div class="tags">${h.items.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
  </div>`).join("");

// Trayectoria
const filaTimeline = (t) => `
  <li class="revelar">
    <span class="fecha">${esc(t.fecha)}</span>
    <h3>${esc(t.titulo)}</h3>
    <p class="lugar">${esc(t.lugar)}</p>
    ${t.texto ? `<p>${esc(t.texto)}</p>` : ""}
  </li>`;
$("#lista-trayectoria").innerHTML = TRAYECTORIA.map(filaTimeline).join("");
$("#lista-formacion").innerHTML = FORMACION.map(filaTimeline).join("");

// Efecto de escritura del rol
const frases = ["Desarrollador web", "React · Vue · PHP", "Java · Python · MySQL", "Siempre aprendiendo"];
let f = 0, c = 0, borrando = false;
(function escribir() {
  const txt = frases[f];
  $("#rol").textContent = txt.slice(0, c);
  if (!borrando && c < txt.length) c++;
  else if (borrando && c > 0) c--;
  else if (!borrando) { borrando = true; return setTimeout(escribir, 1800); }
  else { borrando = false; f = (f + 1) % frases.length; }
  setTimeout(escribir, borrando ? 35 : 70);
})();

// Aparición al hacer scroll
const obs = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => obs.observe(el));

// Tema claro / oscuro (se recuerda en este navegador)
const raiz = document.documentElement;
try { const t = localStorage.getItem("tema"); if (t) raiz.dataset.theme = t; } catch {}
$("#tema").addEventListener("click", () => {
  raiz.dataset.theme = raiz.dataset.theme === "light" ? "dark" : "light";
  try { localStorage.setItem("tema", raiz.dataset.theme); } catch {}
});

// Sombra en la barra al bajar
addEventListener("scroll", () => $(".nav").classList.toggle("scroll", scrollY > 10), { passive: true });
