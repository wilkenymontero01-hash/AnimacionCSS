/* Keny Sweets · el protagonismo lo tiene el CSS (animaciones, transiciones, 3D).
   Este archivo solo agrega: aparición al hacer scroll, inclinación 3D de las tarjetas,
   menú móvil y un pedido sencillo guardado en el navegador. */

const CONTACTO = { whatsapp: "", email: "kenysweets@gmail.com" }; // whatsapp: dígitos con código de país, ej. 56912345678

const POSTRES = [
  { id: "volcan",  nombre: "Volcán de Caramelo",  precio: 5990, img: "postre1.webp", desc: "Helado de vainilla, brownie tibio y un hilo de caramelo que cae en cascada.", etiqueta: "El más pedido" },
  { id: "cereza",  nombre: "Tentación de Cereza", precio: 5490, img: "postre2.webp", desc: "Corazón de chocolate fundido, crema y una cereza encima.", etiqueta: "Chocolate" },
  { id: "cheese",  nombre: "Cheesecake Supremo",  precio: 4990, img: "postre3.webp", desc: "Base crocante, crema suave y cobertura de chocolate con caramelo.", etiqueta: "Clásico" },
  { id: "pausa",   nombre: "Dulce Pausa",         precio: 4490, img: "postre4.webp", desc: "Tarta cremosa con topping de chocolate, perfecta con un café.", etiqueta: "Con café" },
];

const $ = (s, c = document) => c.querySelector(s);
const clp = new Intl.NumberFormat("es-CL");
const fmt = (n) => "$" + clp.format(n);
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tactil = matchMedia("(hover: none)").matches;

/* ---------- Tarjetas ---------- */
const galeria = $("#galeria");
POSTRES.forEach((p, i) => {
  const a = document.createElement("article");
  a.className = "card rv";
  a.style.setProperty("--delay", `${i * 0.1}s`);
  a.innerHTML = `
    <div class="card-in">
      <span class="chapa">${p.etiqueta}</span>
      <div class="foto"><img src="assets/img/${p.img}" alt="${p.nombre}" loading="lazy" width="725" height="900"></div>
      <div class="card-t">
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <div class="card-f"><b>${fmt(p.precio)}</b><button type="button" class="agregar" data-id="${p.id}">Agregar</button></div>
      </div>
    </div>`;
  galeria.append(a);
});

/* Inclinación 3D según el puntero (solo con mouse) */
if (!reducido && !tactil) {
  galeria.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.setProperty("--ry", `${x * 12}deg`); c.style.setProperty("--rx", `${-y * 12}deg`);
    c.style.setProperty("--gx", `${(x + 0.5) * 100}%`); c.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  });
  galeria.addEventListener("pointerout", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg");
  });
}

/* ---------- Aparición al hacer scroll ---------- */
const rv = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window && !reducido) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  rv.forEach((n) => io.observe(n));
} else rv.forEach((n) => n.classList.add("in"));

/* ---------- Menú ---------- */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const abierto = nav.classList.toggle("abierto");
  burger.setAttribute("aria-expanded", abierto);
});
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("abierto"); burger.setAttribute("aria-expanded", "false"); } });
addEventListener("scroll", () => nav.classList.toggle("fijo", scrollY > 20), { passive: true });

/* ---------- Pedido ---------- */
let pedido = {};
try { pedido = JSON.parse(localStorage.getItem("ks:pedido")) || {}; } catch { /* vacío */ }
const dlg = $("#carro"), lineas = $("#lineasCarro"), vacio = $("#carroVacio"), badge = $("#carroN");
const porId = (id) => POSTRES.find((p) => p.id === id);
const guardar = () => { try { localStorage.setItem("ks:pedido", JSON.stringify(pedido)); } catch { /* ignorar */ } };

function avisar(txt) {
  const a = $("#aviso"); a.textContent = txt; a.hidden = false; a.classList.remove("ver"); void a.offsetWidth; a.classList.add("ver");
  clearTimeout(avisar.t); avisar.t = setTimeout(() => (a.hidden = true), 2200);
}

function pintarPedido() {
  const ids = Object.keys(pedido).filter((id) => porId(id) && pedido[id] > 0);
  const cant = ids.reduce((s, id) => s + pedido[id], 0), total = ids.reduce((s, id) => s + pedido[id] * porId(id).precio, 0);
  badge.hidden = cant === 0; badge.textContent = cant;
  vacio.hidden = cant > 0;
  lineas.innerHTML = ids.map((id) => {
    const p = porId(id);
    return `<li><img src="assets/img/${p.img}" alt="" width="56" height="70"><div><b>${p.nombre}</b><small>${fmt(p.precio)} c/u</small></div>
      <div class="q"><button type="button" data-a="-" data-id="${id}" aria-label="Quitar uno de ${p.nombre}">−</button><span>${pedido[id]}</span><button type="button" data-a="+" data-id="${id}" aria-label="Agregar uno de ${p.nombre}">+</button></div></li>`;
  }).join("");
  $("#totalCarro").textContent = fmt(total);
  const env = $("#enviarPedido");
  env.setAttribute("aria-disabled", cant === 0);
  const texto = ["Hola Keny Sweets, quiero hacer este pedido:", ...ids.map((id) => `• ${pedido[id]} × ${porId(id).nombre} (${fmt(pedido[id] * porId(id).precio)})`), `TOTAL: ${fmt(total)}`].join("\n");
  env.href = cant === 0 ? "#" : CONTACTO.whatsapp ? `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}` : `mailto:${CONTACTO.email}?subject=${encodeURIComponent("Pedido Keny Sweets")}&body=${encodeURIComponent(texto)}`;
  guardar();
}

galeria.addEventListener("click", (e) => {
  const b = e.target.closest(".agregar"); if (!b) return;
  pedido[b.dataset.id] = (pedido[b.dataset.id] || 0) + 1;
  b.classList.remove("ok"); void b.offsetWidth; b.classList.add("ok");
  badge.classList.remove("rebota"); void badge.offsetWidth; badge.classList.add("rebota");
  pintarPedido(); avisar(`${porId(b.dataset.id).nombre} agregado a tu pedido`);
});
lineas.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-id]"); if (!b) return;
  pedido[b.dataset.id] = Math.max(0, (pedido[b.dataset.id] || 0) + (b.dataset.a === "+" ? 1 : -1));
  if (!pedido[b.dataset.id]) delete pedido[b.dataset.id];
  pintarPedido();
});
$("#enviarPedido").addEventListener("click", (e) => { if (e.currentTarget.getAttribute("aria-disabled") === "true") e.preventDefault(); });
$("#vaciar").addEventListener("click", () => { pedido = {}; pintarPedido(); });
$("#abrirCarro").addEventListener("click", () => dlg.showModal());
$("#cerrarCarro").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // clic en el fondo

/* ---------- Formulario de contacto (abre el correo) ---------- */
$("#formContacto").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  location.href = `mailto:${CONTACTO.email}?subject=${encodeURIComponent("Mensaje de " + d.get("nombre"))}&body=${encodeURIComponent(d.get("mensaje"))}`;
});

$("#anio").textContent = new Date().getFullYear();
pintarPedido();
