const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const mes = (f) => { const [a, m] = f.split("-"); return `${MESES[+m - 1]} ${a}`; };
const rango = (p) => (p.fechaFin ? `${mes(p.fecha)} – ${mes(p.fechaFin)}` : mes(p.fecha));
const ext = (href, txt) => `<a href="${esc(href)}" target="_blank" rel="noopener">${txt}</a>`;

// Cabecera
$("#nombre").textContent = PERFIL.nombre;
$("#rol").textContent = PERFIL.rol;
$("#ciudad").textContent = PERFIL.ciudad;
$("#enlaces-top").innerHTML = [
  `<a href="mailto:${esc(PERFIL.email)}">Email</a>`,
  ext(PERFIL.github, "GitHub"),
  PERFIL.linkedin ? ext(PERFIL.linkedin, "LinkedIn") : "",
].join("");
$("#link-email-pie").href = "mailto:" + PERFIL.email;
$("#link-email-pie").textContent = PERFIL.email;
$("#anio").textContent = new Date().getFullYear();

// Proyectos (más recientes primero)
const ordenados = [...PROYECTOS].sort((a, b) => (b.fechaFin || b.fecha).localeCompare(a.fechaFin || a.fecha));
$("#lista-proyectos").innerHTML = ordenados.map((p) => `
  <li>
    <span class="fecha">${rango(p)}</span>
    <div class="cuerpo">
      <div class="linea">
        <h3>${esc(p.titulo)}</h3>
        <span class="tipo">${esc(p.tipo)}</span>
      </div>
      <p>${esc(p.descripcion)}</p>
      <div class="pie">
        <span class="tags">${p.tecnologias.map(esc).join(" · ")}</span>
        <span class="acciones">
          ${p.demo ? ext(p.demo, "Ver demo ↗") : ""}
          ${p.repo ? ext(p.repo, "Código ↗") : ""}
        </span>
      </div>
    </div>
  </li>`).join("");

// Experiencia y formación
const fila = (t) => `
  <li>
    <span class="fecha">${esc(t.fecha)}</span>
    <div class="cuerpo">
      <div class="linea"><h3>${esc(t.titulo)}</h3><span class="tipo">${esc(t.lugar)}</span></div>
      ${t.texto ? `<p>${esc(t.texto)}</p>` : ""}
    </div>
  </li>`;
$("#lista-trayectoria").innerHTML = TRAYECTORIA.map(fila).join("");
$("#lista-formacion").innerHTML = FORMACION.map(fila).join("");

// Habilidades
$("#lista-habilidades").innerHTML = HABILIDADES.map((h) =>
  `<dt>${esc(h.grupo)}</dt><dd>${h.items.map(esc).join(" · ")}</dd>`).join("");

// Tema claro / oscuro (se recuerda en este navegador)
const raiz = document.documentElement;
try { const t = localStorage.getItem("tema"); if (t) raiz.dataset.theme = t; } catch {}
$("#tema").addEventListener("click", () => {
  const oscuro = raiz.dataset.theme ? raiz.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  raiz.dataset.theme = oscuro ? "light" : "dark";
  try { localStorage.setItem("tema", raiz.dataset.theme); } catch {}
});
