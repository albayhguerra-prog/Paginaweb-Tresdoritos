/* ============================================================
   TRES DORITOS · Lógica de menú, carrito, validación y WhatsApp
   ============================================================ */

const WHATSAPP_NUMBER = "573160654268"; 
const DELIVERY_FEE = 5000;              
const IMG = "assets/img/";

/* ---------- DATOS DEL MENÚ ---------- */
const DESC_DORILOCO = "Lechuga, maíz desgranado, salsa de la casa, pico de gallo, queso rayado, pollo y carne desmechado";
const DESC_PERRO = "Pan brioche, salchicha americana, queso gratinado, doritos, pollo con salsa de la casa, maíz, tocineta, papas a la francesa.";

const PRODUCTS = [
  { id: "mega-queso", name: "Mega Queso", desc: DESC_DORILOCO, price: 15000, img: "doritos megaqueso.jpg", cats: ["favoritos", "dorilocos"] },
  { id: "incognito", name: "Incognito", desc: DESC_DORILOCO, price: 15000, img: "doritos incognito.jpg", cats: ["dorilocos"] },
  { id: "sabor-bbq", name: "Sabor BBQ", desc: DESC_DORILOCO, price: 15000, img: "doritos bbq.jpg", cats: ["favoritos", "dorilocos"] },
  { id: "flamin-hot", name: "Flamin Hot", desc: DESC_DORILOCO, price: 15000, img: "doritos hot.jpg", cats: ["dorilocos"] },
  { id: "torta", name: "Torta", desc: "Chocolate con arequipe", price: 8000, img: "torta.png", cats: ["favoritos", "nuevos"] },
  { id: "tres-doritos", name: "Tres Doritos", desc: "Pan tipo pretzel, carne, carne desmechada, pollo desmechado, queso americano, cebolla crispy, lechuga, doritos, maíz", price: 24000, img: "hamburguesa tres doritos.jpg", cats: ["favoritos", "hamburguesas"] },
  { id: "marranita", name: "La Marranita", desc: "Pan tipo pretzel, carne, bondiola desmechada en salsa BBQ, queso americano, cebolla crispy, tocineta, lechuga, tomate", price: 24000, img: "hamburguesa la marranita.jpg", cats: ["hamburguesas"] },
  { id: "pollo-fest", name: "Pollo Fest", desc: "Pan tipo pretzel, salsa de la casa, lechuga, carne, pollo en salsa tarta, queso americano, cebolla crispy, maíz, tomate", price: 24000, img: "hamburguesa pollo fest.jpg", cats: ["hamburguesas"] },
  { id: "desmechada-brutal", name: "La Desmechada Brutal", desc: "Pan tipo pretzel, carne, carne desmechada con hogao, pechuga, carne, queso americano, cebolla crispy, pepinillos, lechuga", price: 24000, img: "hamburguesa desmechada.jpg", cats: ["hamburguesas"] },
  { id: "papas", name: "Sabor de papas", desc: "Tocineta, Limón, Queso y BBQ.", price: null, img: "papas.png", cats: ["hamburguesas"] },
  { id: "perro-pollo-fest", name: "Perro Pollo Fest", desc: DESC_PERRO, price: 24000, img: "perrocaliente.png", cats: ["favoritos", "perros", "nuevos"] },
];

const DRINKS = [
  { group: "Bebidas frías", items: [
    ["Soda Bretaña", 4000], ["Coca-Cola 0", 4000], ["Coca-Cola", 4000], ["Quatro", 4000], ["Ginger", 4000],
    ["Sprite", 4000], ["Agua", 3000], ["Cola & Pola", 5000], ["Coronita", 6000], ["Águila", 4000], ["Poker", 4000] ] },
  { group: "Bebidas calientes", items: [
    ["Cappuccino pequeño", 7000], ["Cappuccino grande", 6500], ["Americano pequeño", 6000], ["Americano grande", 6000],
    ["Expreso sencillo", 3000], ["Expreso doble", 6000], ["Late pequeño", 4000], ["Late grande", 6000] ] },
  { group: "Granizados: Borde de chamoy y Toppings", items: [
    ["Sin alcohol", 6000], ["Con alcohol", 8000, "Refrescante y con el toque ácido de la fruta."] ] },
  { group: "Sodas italianas", items: [
    ["Arándanos con flor de jamaica", 8000], ["Maracuyá manzana", 8000], ["Kiwi con manzana", 8000], ["Maracumango", 8000],
    ["Frutos rojos", 8000], ["Tamarindo", 8000], ["Maracuyá", 8000], ["Lulo", 8000] ] },
];

const CATEGORIES = [
  ["favoritos", "Favoritos"], ["dorilocos", "Dorilocos"], ["hamburguesas", "Hamburguesas"],
  ["perros", "Perros"], ["nuevos", "Nuevos"], ["bebidas", "Bebidas"],
];

/* Índice por id (incluye bebidas) para el carrito */
const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
const CATALOG = {};
PRODUCTS.forEach(p => { if (p.price) CATALOG[p.id] = p; });
DRINKS.forEach(g => g.items.forEach(([name, price]) => {
  CATALOG["bebida-" + slug(g.group + name)] = { id: "bebida-" + slug(g.group + name), name, price, img: null };
}));

/* ---------- UTILIDADES ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => "$ " + n.toLocaleString("es-CO");
const imgSrc = f => IMG + encodeURI(f);

/* ---------- ESTADO DEL CARRITO (se guarda en el navegador) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("tresdoritos-cart")) || {}; } catch { cart = {}; }
Object.keys(cart).forEach(id => { if (!CATALOG[id]) delete cart[id]; });
let delivery = "Domicilio";

function saveCart() { try { localStorage.setItem("tresdoritos-cart", JSON.stringify(cart)); } catch {} }
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const subtotal = () => Object.entries(cart).reduce((t, [id, q]) => t + CATALOG[id].price * q, 0);
const deliveryCost = () => (cartCount() && delivery === "Domicilio" ? DELIVERY_FEE : 0);

/* ---------- CATÁLOGO ---------- */
let activeTab = "favoritos";

function renderTabs() {
  $("#tabs").innerHTML = CATEGORIES.map(([id, label]) =>
    `<button class="tab" role="tab" data-tab="${id}" aria-selected="${id === activeTab}">${label}</button>`).join("");
}

function cardHTML(p) {
  const foot = p.price
    ? `<div class="card-foot"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}">+ Agregar</button></div>` : "";
  return `<article class="card"><img src="${imgSrc(p.img)}" alt="${p.name}" loading="lazy">
    <div class="card-body"><h3>${p.name}</h3><p>${p.desc}</p>${foot}</div></article>`;
}

function renderCatalog() {
  const box = $("#catalog");
  if (activeTab === "bebidas") {
    box.innerHTML = DRINKS.map(g => `<div class="group"><h3>${g.group}</h3><div class="list">` +
      g.items.map(([name, price, note]) => {
        const id = "bebida-" + slug(g.group + name);
        return `<div class="row"><b>${name}${note ? `<em>${note}</em>` : ""}</b><span class="price">${money(price)}</span>
          <button class="add" data-add="${id}">+ Agregar</button></div>`;
      }).join("") + `</div></div>`).join("");
  } else {
    box.innerHTML = `<div class="grid">${PRODUCTS.filter(p => p.cats.includes(activeTab)).map(cardHTML).join("")}</div>`;
  }
}

/* ---------- CARRITO ---------- */
function totalsHTML() {
  const sub = subtotal(), dom = deliveryCost();
  return `<div><span>Subtotal</span><span>${money(sub)}</span></div>
    <div><span>Domicilio</span><span>${money(dom)}</span></div>
    <div class="total"><span>TOTAL</span><span>${money(sub + dom)}</span></div>`;
}

function renderCart() {
  const n = cartCount();
  $("#cartCount").textContent = n;
  $("#cartItemsTxt").textContent = n;
  const list = $("#cartList");
  const ids = Object.keys(cart);
  if (!ids.length) {
    list.innerHTML = `<div class="empty"><p>Tu carrito está vacío. ¡Ese antojo no se va a pedir solo!</p><a href="#menu" class="btn btn-red" data-home>Ver el menú</a></div>`;
  } else {
    list.innerHTML = ids.map(id => {
      const p = CATALOG[id];
      const img = p.img ? `<img src="${imgSrc(p.img)}" alt="${p.name}">` : `<img src="${IMG}${encodeURI("foto principal.png")}" alt="">`;
      return `<div class="item">${img}<div><h3>${p.name}</h3><div class="p">${money(p.price)}</div>
        <div class="qty"><button data-dec="${id}" aria-label="Quitar uno">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="Agregar uno">+</button></div>
        <button class="del" data-del="${id}">Eliminar</button></div></div>`;
    }).join("");
  }
  $("#cartTotals").innerHTML = ids.length ? totalsHTML() : "";
  $("#checkoutTotals").innerHTML = totalsHTML().replace("TOTAL", "TOTAL DEL PEDIDO");
  $("#goCheckout").setAttribute("aria-disabled", ids.length ? "false" : "true");
  saveCart();
}

function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

document.addEventListener("click", e => {
  const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-del],[data-tab]");
  if (!t) return;
  if (t.dataset.tab) { activeTab = t.dataset.tab; renderTabs(); renderCatalog(); return; }
  if (t.dataset.add) { change(t.dataset.add, 1); toast(CATALOG[t.dataset.add].name + " agregado al pedido"); }
  if (t.dataset.inc) change(t.dataset.inc, 1);
  if (t.dataset.dec) change(t.dataset.dec, -1);
  if (t.dataset.del) change(t.dataset.del, -cart[t.dataset.del]);
});

/* ---------- VISTAS Y NAVEGACIÓN (RF-01) ---------- */
function route() {
  const h = location.hash || "#inicio";
  const view = h === "#carrito" ? "cart" : h === "#pedido" ? "checkout" : "home";
  if (view === "checkout" && !cartCount()) { location.hash = "#carrito"; return; }
  $$(".view").forEach(v => v.hidden = v.id !== "view-" + view);
  if (view === "home") {
    const target = $(h);
    requestAnimationFrame(() => target ? target.scrollIntoView() : window.scrollTo(0, 0));
  } else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

$$("[data-home]").forEach(a => a.addEventListener("click", () => { if (location.hash === a.getAttribute("href")) route(); }));

/* ---------- FORMULARIO Y WHATSAPP (RF-05, RF-06, RF-07) ---------- */
const form = $("#orderForm");

$$('input[name="entrega"]').forEach(r => r.addEventListener("change", () => { delivery = r.value; renderCart(); }));

const RULES = {
  nombre: v => v.trim().length >= 3 && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/.test(v.trim()) || "Escribe tu nombre completo (solo letras).",
  telefono: v => /^3\d{9}$/.test(v.replace(/[\s()-]/g, "").replace(/^\+?57/, "")) || "Ingresa un celular colombiano de 10 dígitos (ej. 300 123 4567).",
  direccion: v => v.trim().length >= 6 || "Escribe tu dirección con barrio y detalles.",
};

function validate() {
  let first = null;
  Object.keys(RULES).forEach(name => {
    const input = form.elements[name];
    const res = RULES[name](input.value);
    const ok = res === true;
    input.classList.toggle("invalid", !ok);
    $(`[data-err="${name}"]`).textContent = ok ? "" : res;
    if (!ok && !first) first = input;
  });
  if (first) first.focus();
  return !first;
}
Object.keys(RULES).forEach(n => form.elements[n].addEventListener("input", e => {
  e.target.classList.remove("invalid"); $(`[data-err="${n}"]`).textContent = "";
}));

function buildMessage() {
  const f = form.elements;
  const lines = ["🔥 *NUEVO PEDIDO · TRES DORITOS* 🔥", "", "*Productos:*"];
  Object.entries(cart).forEach(([id, q]) => {
    const p = CATALOG[id];
    lines.push(`• ${q} x ${p.name} — ${money(p.price * q)}`);
  });
  lines.push("", `Subtotal: ${money(subtotal())}`, `Domicilio: ${money(deliveryCost())}`, `*TOTAL: ${money(subtotal() + deliveryCost())}*`, "",
    "*Datos del cliente:*",
    `Nombre: ${f.nombre.value.trim()}`,
    `Teléfono: ${f.telefono.value.trim()}`,
    `Dirección: ${f.direccion.value.trim()}`,
    `Entrega: ${f.entrega.value}`,
    `Pago: ${f.pago.value}`);
  if (f.comentario.value.trim()) lines.push(`Comentario: ${f.comentario.value.trim()}`);
  return lines.join("\n");
}

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!cartCount()) { toast("Tu carrito está vacío"); location.hash = "#carrito"; return; }
  if (!validate()) { toast("Revisa los campos marcados en rojo"); return; }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
  window.open(url, "_blank", "noopener");
});

/* ---------- INICIO ---------- */
$("#waLink").href = `https://wa.me/${WHATSAPP_NUMBER}`;
renderTabs(); renderCatalog(); renderCart(); route();