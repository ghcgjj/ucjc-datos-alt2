// src/ucjc-datos.js
var e = null;
function t() {
	return e || (e = new Promise((t, n) => {
		let r = indexedDB.open("ucjc-datos-alt2", 1);
		r.onupgradeneeded = () => {
			let e = r.result;
			e.objectStoreNames.contains("pedidos") || e.createObjectStore("pedidos", { keyPath: "id" }).createIndex("userId", "userId"), e.objectStoreNames.contains("usuarios") || e.createObjectStore("usuarios", { keyPath: "id" }), e.objectStoreNames.contains("roles") || e.createObjectStore("roles", { keyPath: "nombre" }), e.objectStoreNames.contains("sesiones") || e.createObjectStore("sesiones", {
				keyPath: "id",
				autoIncrement: !0
			});
		}, r.onsuccess = () => {
			let n = r.result;
			n.onversionchange = () => {
				n.close(), e = null;
			}, n.onclose = () => {
				e = null;
			}, t(n);
		}, r.onerror = () => {
			e = null, n(r.error);
		};
	}), e);
}
var n = Promise.resolve(), r = (e) => {
	let t = n.then(e);
	return n = t.catch(() => {}), t;
};
async function i(e, n, r) {
	let i = await t();
	return new Promise((t, a) => {
		let o = i.transaction(e, n), s = r(o.objectStore(e));
		o.oncomplete = () => t(s && "result" in s ? s.result : void 0), o.onerror = () => a(o.error);
	});
}
var a = {
	todos: (e) => i(e, "readonly", (e) => e.getAll()),
	guardar: (e, t) => i(e, "readwrite", (e) => e.put(t)),
	borrarTodo: (e) => i(e, "readwrite", (e) => e.clear()),
	async pedidosGuardados(e) {
		let t = await this.todos("pedidos");
		return e == null ? t : t.filter((t) => t.userId === e);
	},
	sesionesGuardadas: () => a.todos("sesiones"),
	async guardarPedido(e) {
		let t = {
			descuentoEmpleado: 0,
			creadoEn: e.creadoEn || (/* @__PURE__ */ new Date()).toISOString(),
			...e
		};
		return await this.guardar("pedidos", t), t;
	}
};
async function o() {
	if (!(await a.todos("pedidos")).length) {
		for (let e of [
			{
				id: "PED-123",
				userId: "u1",
				prenda: "Camiseta UCJC",
				estado: "en reparto",
				total: 19.9,
				fecha: "2026-10-12",
				descuentoEmpleado: 0,
				lineas: [{
					productoId: "prod-101",
					nombre: "Camiseta Técnica UCJC",
					precio: 19.9,
					cantidad: 1
				}]
			},
			{
				id: "PED-124",
				userId: "u2",
				prenda: "Sudadera UCJC",
				estado: "pagado",
				moneda: "USD",
				total: 39.5,
				fecha: "2026-10-14",
				descuentoEmpleado: 10,
				lineas: [{
					productoId: "prod-102",
					nombre: "Sudadera con capucha",
					precio: 39.5,
					cantidad: 1
				}]
			},
			{
				id: "PED-125",
				userId: "u1",
				prenda: "Gorra UCJC",
				estado: "entregado",
				total: 12,
				fecha: "2026-10-20",
				descuentoEmpleado: 0,
				lineas: [{
					productoId: "prod-109",
					nombre: "Gorra bordada",
					precio: 12,
					cantidad: 1
				}]
			},
			{
				id: "PED-126",
				userId: "u3",
				prenda: "Mochila UCJC",
				estado: "preparando",
				moneda: "GBP",
				total: 34,
				fecha: "2026-10-28",
				descuentoEmpleado: 15,
				lineas: [{
					productoId: "prod-105",
					nombre: "Mochila UCJC",
					precio: 29.5,
					cantidad: 1
				}, {
					productoId: "prod-106",
					nombre: "Cuaderno A4",
					precio: 4.5,
					cantidad: 1
				}]
			},
			{
				id: "PED-127",
				userId: "u1",
				prenda: "Sudadera con capucha",
				estado: "pagado",
				total: 19.98,
				fecha: "2026-11-27",
				descuentoEmpleado: 0,
				campana: {
					codigo: "black-friday-2026",
					etiqueta: "Black Friday"
				},
				lineas: [{
					productoId: "prod-102",
					nombre: "Sudadera con capucha",
					precio: 19.98,
					cantidad: 1
				}]
			},
			{
				id: "PED-128",
				userId: "u3",
				prenda: "Taza de graduación",
				estado: "entregado",
				total: 9.95,
				fecha: "2026-02-14",
				descuentoEmpleado: 0,
				lineas: [{
					productoId: "prod-107",
					nombre: "Taza de graduación",
					precio: 9.95,
					cantidad: 1
				}]
			},
			{
				id: "PED-129",
				userId: "u2",
				prenda: "Bufanda de punto",
				estado: "entregado",
				moneda: "USD",
				total: 16,
				fecha: "2025-12-20",
				descuentoEmpleado: 10,
				lineas: [{
					productoId: "prod-113",
					nombre: "Bufanda de punto",
					precio: 16,
					cantidad: 1
				}]
			}
		]) await a.guardar("pedidos", e);
		await a.guardar("usuarios", {
			id: "u1",
			nombre: "Ana Ruiz",
			email: "ana@ucjc.edu",
			rol: "cliente"
		}), await a.guardar("usuarios", {
			id: "u2",
			nombre: "Luis Pérez",
			email: "luis@ucjc.edu",
			rol: "empleado"
		}), await a.guardar("usuarios", {
			id: "u3",
			nombre: "Marta Gil",
			email: "marta@ucjc.edu",
			rol: "cliente"
		}), await a.guardar("roles", {
			nombre: "cliente",
			permisos: ["ver-pedidos-propios"]
		}), await a.guardar("roles", {
			nombre: "empleado",
			permisos: ["ver-pedidos-propios", "descuento"]
		}), await a.guardar("roles", {
			nombre: "admin",
			permisos: ["*"]
		});
	}
}
var s = [
	"EUR",
	"USD",
	"GBP"
], c = (e) => {
	let t = String(e ?? "").trim().toUpperCase();
	return s.includes(t) ? t : "EUR";
}, l = "es-ES", u = (e, t) => {
	try {
		return Number(e || 0).toLocaleString(l, {
			style: "currency",
			currency: c(t)
		});
	} catch {
		return Number(e || 0).toLocaleString("es-ES", {
			style: "currency",
			currency: c(t)
		});
	}
}, d = (e) => {
	let t = {};
	e.forEach((e) => {
		let n = c(e.moneda);
		t[n] = (t[n] || 0) + Number(e.total || 0);
	});
	let n = Object.keys(t);
	return n.length ? n.map((e) => u(t[e], e)).join("<br>") : u(0, "EUR");
};
function f(e) {
	let t = 1 + (4 - new Date(Date.UTC(e, 10, 1)).getUTCDay() + 7) % 7 + 21 + 1, n = Date.UTC(e, 10, t);
	return [n, n + 2592e5];
}
var p = {
	"black-friday": {
		etiqueta: "Black Friday",
		clase: "c-bf"
	},
	"san-valentin": {
		etiqueta: "San Valentín",
		clase: "c-sv"
	},
	navidad: {
		etiqueta: "Navidad",
		clase: "c-nav"
	},
	rebajas: {
		etiqueta: "Rebajas de enero",
		clase: "c-reb"
	},
	"vuelta-campus": {
		etiqueta: "Vuelta al campus",
		clase: "c-vc"
	},
	normal: {
		etiqueta: "Normal",
		clase: "c-normal"
	}
};
function m(e) {
	let t = Date.parse(String(e || "").slice(0, 10) + "T00:00:00Z");
	if (Number.isNaN(t)) return {
		codigo: "normal",
		etiqueta: "Normal"
	};
	let n = new Date(t), r = n.getUTCFullYear(), i = n.getUTCMonth() + 1, a = n.getUTCDate(), [o, s] = f(r);
	return ((e) => ({
		codigo: e === "normal" ? "normal" : `${e}-${r}`,
		etiqueta: p[e].etiqueta
	}))(t >= o && t <= s ? "black-friday" : i === 2 && a >= 7 && a <= 14 ? "san-valentin" : i === 12 && a >= 1 || i === 1 && a <= 6 ? "navidad" : i === 1 ? "rebajas" : i === 9 ? "vuelta-campus" : "normal");
}
var h = (e) => e && e.campana && e.campana.etiqueta ? e.campana : m(e && e.fecha), g = (e) => (p[Object.keys(p).find((t) => String(e.codigo || "").startsWith(t))] || p.normal).clase, _ = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), v = {
	ink: "var(--ucjc-ink, #1a242c)",
	muted: "var(--ucjc-muted, #5a6a76)",
	fog: "var(--ucjc-fog, #f3f6f4)",
	mist: "var(--ucjc-mist, #e6ece8)",
	panel: "var(--ucjc-panel, #fbfcfb)",
	brand: "var(--ucjc-brand, #0b3d4a)",
	bright: "var(--ucjc-brand-bright, #146b7a)",
	leaf: "var(--ucjc-leaf, #2f6f4e)",
	warn: "var(--ucjc-warn, #8a3a3a)",
	sans: "var(--ucjc-font-sans, \"Segoe UI\", sans-serif)",
	display: "var(--ucjc-font-display, Georgia, serif)",
	radius: "var(--ucjc-radius, 6px)",
	space: "var(--ucjc-space, 0.75rem)",
	spaceLg: "var(--ucjc-space-lg, 1.25rem)",
	ease: "var(--ucjc-ease, cubic-bezier(.2, .8, .2, 1))"
};
v.edge = `var(--ucjc-edge, color-mix(in srgb, ${v.brand} 14%, transparent))`;
var y = (e, t) => `color-mix(in srgb, ${e} ${t}%, transparent)`, b = (e, t, n) => `color-mix(in srgb, ${e} ${t}%, ${n})`, x = (e) => `calc(${v.space} * ${e})`, S = (e) => `background:${b(e, 14, v.panel)};color:${b(e, 85, v.ink)};border:1px solid ${y(e, 28)}`, C = `
  :host { display:block; width:100%; min-width:0; contain:inline-size; font-family:${v.sans}; color:${v.ink}; }
  * { box-sizing:border-box; }
  [hidden] { display:none; }
  .wrap { container-type:inline-size; container-name:datos; background:${v.fog}; border:1px solid ${v.edge}; border-radius:calc(${v.radius} * 2); padding:${v.spaceLg}; }
  header { display:flex; align-items:flex-start; justify-content:space-between; gap:${v.space}; flex-wrap:wrap; margin-bottom:${v.spaceLg}; }
  .eyebrow { margin:0 0 4px; font-size:.68rem; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:${v.bright}; }
  h2 { margin:0; font-family:${v.display}; font-weight:800; font-size:1.9rem; line-height:1; letter-spacing:-.02em; color:${v.brand}; }
  .sub { color:${v.muted}; font-size:.82rem; margin-top:${x(.4)}; }
  .badge { background:${v.brand}; color:${v.panel}; border-radius:${v.radius}; padding:${x(.35)} ${x(.8)}; font-size:.7rem; font-weight:700; letter-spacing:.08em; }
  .camp-activa { display:inline-flex; align-items:center; gap:${x(.5)}; margin-top:${x(.6)}; font-size:.8rem; color:${v.muted}; }
  .camp-activa i { width:7px; height:7px; border-radius:50%; background:${v.warn}; box-shadow:0 0 0 4px ${y(v.warn, 18)}; }
  .kpis { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:${v.space}; margin-bottom:${v.space}; }
  .kpi { background:${v.panel}; border:1px solid ${v.edge}; border-radius:${v.radius}; padding:${x(1.1)} ${x(1.3)}; position:relative; overflow:hidden; }
  .kpi::after { content:""; position:absolute; left:0; top:0; bottom:0; width:3px; background:${v.bright}; }
  .kpi span { color:${v.muted}; font-size:.68rem; font-weight:700; text-transform:uppercase; letter-spacing:.1em; }
  .kpi b { display:block; margin-top:${x(.4)}; font-family:${v.display}; font-weight:700; font-size:2rem; line-height:1.05; color:${v.brand}; font-variant-numeric:tabular-nums lining-nums; }
  .kpi b.multi { font-size:1.05rem; line-height:1.45; }
  .kpi small { display:block; margin-top:2px; color:${v.muted}; font-size:.74rem; }
  .card { background:${v.panel}; border:1px solid ${v.edge}; border-radius:${v.radius}; padding:${v.spaceLg}; margin-bottom:${v.space}; min-width:0; }
  .card-cab { display:flex; justify-content:space-between; align-items:baseline; gap:${v.space}; margin-bottom:${v.space}; flex-wrap:wrap; }
  .card h3 { margin:0; font-family:${v.display}; font-weight:700; font-size:1.15rem; color:${v.brand}; }
  .cuenta { font-size:.76rem; color:${v.muted}; }
  .tabla { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; font-size:.86rem; }
  th { text-align:left; color:${v.muted}; font-weight:700; font-size:.66rem; text-transform:uppercase; letter-spacing:.1em; padding:${x(.6)} ${x(.7)}; border-bottom:1px solid ${v.edge}; white-space:nowrap; }
  td { padding:${x(.75)} ${x(.7)}; border-bottom:1px solid ${v.mist}; white-space:nowrap; }
  td.largo { white-space:normal; min-width:140px; }
  tbody tr { transition:background .2s ${v.ease}; }
  tbody tr:hover { background:${b(v.bright, 5, v.panel)}; }
  tr:last-child td { border-bottom:none; }
  .id { font-weight:700; color:${v.brand}; font-variant-numeric:tabular-nums; }
  .num { text-align:right; font-variant-numeric:tabular-nums lining-nums; }
  .total { font-weight:700; }
  .vacio { color:${v.muted}; padding:${v.spaceLg} ${x(.3)}; text-align:center; font-style:italic; }
  mark { background:${y(v.bright, 22)}; color:inherit; border-radius:3px; padding:0 1px; }
  .estado, .campana, .moneda, .rol { display:inline-block; padding:2px ${x(.6)}; border-radius:${v.radius}; font-size:.72rem; font-weight:600; white-space:nowrap; }
  .e-pagado { ${S(v.bright)} } .e-preparando { ${S(v.warn)} } .e-en-reparto { ${S(v.brand)} } .e-entregado { ${S(v.leaf)} } .e-otro { ${S(v.muted)} }
  .c-bf { background:${v.ink}; color:${v.panel}; border:1px solid ${v.ink}; } .c-sv { ${S(v.warn)} } .c-nav { ${S(v.leaf)} }
  .c-reb { ${S(v.bright)} } .c-vc { ${S(v.brand)} } .c-normal { ${S(v.muted)} }
  .moneda, .rol { ${S(v.brand)} }
  .buscador { display:flex; gap:${x(.6)}; flex-wrap:wrap; align-items:center; margin-bottom:${v.space}; }
  .caja-busqueda { flex:1 1 260px; display:flex; align-items:center; gap:${x(.6)}; background:${v.panel}; border:1px solid ${v.edge}; border-radius:${v.radius}; padding:0 ${x(.5)} 0 ${v.space}; color:${v.muted}; transition:border-color .2s, box-shadow .2s; }
  .caja-busqueda:focus-within { border-color:${v.bright}; box-shadow:0 0 0 4px ${y(v.bright, 14)}; }
  .caja-busqueda input { flex:1; min-width:0; border:0; outline:0; background:none; font:inherit; font-size:.9rem; padding:${x(.85)} 0; color:${v.ink}; }
  .caja-busqueda button { padding:${x(.3)} ${x(.6)}; }
  .filtros { display:flex; gap:4px; flex-wrap:wrap; }
  .filtro { background:${v.panel}; color:${v.muted}; border:1px solid ${v.edge}; }
  .filtro[aria-pressed="true"] { background:${v.brand}; color:${v.panel}; border-color:${v.brand}; }
  select { font:inherit; font-size:.82rem; color:${v.ink}; background:${v.panel}; border:1px solid ${v.edge}; border-radius:${v.radius}; padding:${x(.65)} ${x(.8)}; }
  .barras { display:flex; flex-direction:column; gap:${x(.6)}; }
  .barra { display:grid; grid-template-columns:140px 1fr 32px; align-items:center; gap:${v.space}; font-size:.82rem; }
  .barra i { display:block; height:8px; border-radius:${v.radius}; background:${v.mist}; overflow:hidden; }
  .barra i em { display:block; height:100%; border-radius:${v.radius}; background:${v.bright}; transition:width .8s ${v.ease}; }
  .barra b { text-align:right; font-variant-numeric:tabular-nums; }
  .acciones { display:flex; gap:${x(.6)}; flex-wrap:wrap; margin-top:${v.space}; }
  button { font:inherit; font-size:.82rem; font-weight:600; border:1px solid ${v.brand}; border-radius:${v.radius}; padding:${x(.65)} ${x(1.1)}; cursor:pointer; background:${v.brand}; color:${v.panel}; transition:background .2s, border-color .2s, color .2s; }
  button:hover { background:${v.bright}; border-color:${v.bright}; }
  button.sec { background:${v.panel}; color:${v.brand}; border-color:${v.edge}; }
  button.sec:hover { border-color:${v.bright}; }
  .filtro:hover { color:${v.brand}; background:${v.fog}; border-color:${v.bright}; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline:2px solid ${v.bright}; outline-offset:2px; }
  .grid2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:${v.space}; }
  .nota { margin:${x(.6)} 0 0; font-size:.72rem; color:${v.muted}; }
  .abrir { width:22px; height:22px; padding:0; margin-right:${x(.4)}; border-radius:${v.radius}; background:${v.panel}; color:${v.brand}; border:1px solid ${v.edge}; font-size:1rem; line-height:1; transition:transform .25s ${v.ease}, background .2s; vertical-align:middle; }
  .abrir:hover { background:${v.fog}; }
  tr.abierta .abrir { transform:rotate(90deg); background:${v.brand}; color:${v.panel}; border-color:${v.brand}; }
  tr.abierta td { border-bottom-color:transparent; background:${b(v.bright, 5, v.panel)}; }
  tr.detalle td { background:${b(v.bright, 5, v.panel)}; padding:0 ${x(.7)} ${v.space} ${x(2.6)}; white-space:normal; }
  table.lineas { font-size:.8rem; background:${v.panel}; border:1px solid ${v.edge}; border-radius:${v.radius}; }
  table.lineas th { padding:${x(.45)} ${x(.7)}; } table.lineas td { padding:${x(.45)} ${x(.7)}; background:${v.panel}; }
  .cartel { display:flex; justify-content:space-between; align-items:center; gap:${v.space}; flex-wrap:wrap; margin-bottom:${v.space}; padding:${v.spaceLg}; border-radius:${v.radius}; background:${v.ink}; color:${v.panel}; position:relative; overflow:hidden; }
  .cartel::after { content:""; position:absolute; inset:auto -10% -60% 40%; height:140%; background:radial-gradient(closest-side, ${y(v.bright, 45)}, transparent); pointer-events:none; }
  .cartel > * { position:relative; z-index:1; }
  .cartel p { margin:0; }
  .cartel-eti { font-size:.66rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:${b(v.bright, 50, v.panel)}; }
  .cartel-tit { font-family:${v.display}; font-weight:800; font-size:1.8rem; line-height:1.1; letter-spacing:-.02em; }
  .cartel-sub { font-size:.8rem; color:${y(v.panel, 75)}; margin-top:2px; }
  button.claro { background:transparent; color:${v.panel}; border-color:${y(v.panel, 40)}; }
  button.claro:hover { background:${v.panel}; color:${v.ink}; border-color:${v.panel}; }
  .mios { border-left:3px solid ${v.leaf}; }
  .mios-lista { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:${x(.6)}; }
  .mio { display:grid; grid-template-columns:auto 1fr; gap:2px ${x(.6)}; align-items:center; padding:${x(.7)}; border:1px solid ${v.edge}; border-radius:${v.radius}; font-size:.8rem; background:${v.fog}; }
  .mio b { color:${v.brand}; } .mio span:not(.estado) { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .mio strong { text-align:right; }
  .mio small { grid-column:1 / -1; color:${v.muted}; font-size:.72rem; }
  .card-cab h3 { margin-right:auto; }
  button.mini { padding:${x(.35)} ${x(.7)}; font-size:.74rem; }
  .avisos { display:grid; gap:${x(.5)}; margin-bottom:${v.space}; }
  .aviso { display:flex; align-items:center; gap:${x(.8)}; padding:${x(.8)} ${x(1.1)}; border-radius:${v.radius}; border:1px solid ${v.edge}; background:${v.panel}; animation:entra .35s ${v.ease} both; }
  .aviso div { display:grid; gap:1px; min-width:0; }
  .aviso b { font-size:.86rem; } .aviso small { color:${v.muted}; font-size:.76rem; }
  .aviso svg { flex:none; }
  .a-carrito { border-left:3px solid ${v.bright}; } .a-carrito svg { color:${v.bright}; }
  .a-curso { border-left:3px solid ${v.warn}; background:${b(v.warn, 6, v.panel)}; }
  .a-sel { border-left:3px solid ${v.leaf}; } .a-sel svg { color:${v.leaf}; }
  .punto { flex:none; width:10px; height:10px; border-radius:50%; background:${v.warn}; box-shadow:0 0 0 0 ${y(v.warn, 50)}; animation:late 1.6s infinite; }
  @keyframes entra { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:none; } }
  @keyframes late { 70% { box-shadow:0 0 0 8px ${y(v.warn, 0)}; } 100% { box-shadow:0 0 0 0 ${y(v.warn, 0)}; } }
  @media (prefers-reduced-motion: reduce) { .aviso, .punto { animation:none; } }
  /* Densidad compacta (preferencias-cambiadas@1) */
  :host([data-compacta]) .wrap { padding:${v.space}; }
  :host([data-compacta]) .card { padding:${v.space}; margin-bottom:${x(.6)}; }
  :host([data-compacta]) td { padding:${x(.4)} ${x(.6)}; }
  :host([data-compacta]) th { padding:${x(.4)} ${x(.6)}; }
  :host([data-compacta]) .kpi { padding:${x(.7)} ${x(.9)}; }
  :host([data-compacta]) .kpi b { font-size:1.5rem; }
  :host([data-compacta]) header { margin-bottom:${v.space}; }
  :host([data-compacta]) .mio { padding:${x(.45)}; }
  @container datos (max-width:760px) {
    .kpis { grid-template-columns:repeat(2,minmax(0,1fr)); }
    .grid2 { grid-template-columns:1fr; }
    .barra { grid-template-columns:110px 1fr 28px; }
  }
  @container datos (max-width:420px) { .kpis { grid-template-columns:1fr; } h2 { font-size:1.5rem; } }
`, w = (e) => {
	let [t, n] = String(e || "").split("@");
	return n ? `${t.slice(0, 1)}***@${n}` : e ? "***" : "—";
}, T = (e) => String(e ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""), E = [
	"pagado",
	"preparando",
	"en reparto",
	"entregado"
], D = {
	pedido1: "ucjc:compra:pedido-confirmado@1",
	pedido2: "ucjc:compra:pedido-confirmado@2",
	sesion: "ucjc:identidad:sesion-cambiada@1",
	campana: "ucjc:descubrimiento:campana-cambiada@1",
	moneda: "ucjc:descubrimiento:moneda-cambiada@1",
	lista: "ucjc:datos:lista-pedidos-cambiada@1",
	carrito: "ucjc:compra:carrito-cambiado@1",
	preferencias: "ucjc:identidad:preferencias-cambiadas@1",
	seleccion: "ucjc:descubrimiento:seleccion-cambiada@1",
	checkout: "ucjc:compra:checkout-iniciado@1",
	lista2: "ucjc:datos:lista-pedidos-cambiada@2",
	carrito2: "ucjc:compra:carrito-cambiado@2"
}, O = {
	es: {
		misPedidos: "Mis pedidos",
		panel: "Panel de datos",
		panelSub: "Pedidos, campañas, usuarios y sesiones de la tienda",
		tusPedidos: "Tus pedidos",
		pedidos: "Pedidos",
		clientes: "Clientes",
		deIdentidad: "recibidos de Identidad",
		porCampana: "Pedidos por campaña",
		roles: "Roles y permisos",
		sesiones: "Últimas sesiones",
		permisos: "Permisos",
		rol: "Rol",
		inicio: "Inicio",
		modo: "Modo",
		nombre: "Nombre",
		correo: "Correo",
		correosOcultos: "Los correos se muestran ocultos en el panel.",
		sinSesion: "Sesión cerrada: la lista está vacía. Inicia sesión para ver tus pedidos.",
		aunNo: "Aún no tienes pedidos.",
		ninguno: "Ningún pedido coincide.",
		sinPedidos: "Sin pedidos todavía.",
		ningunoCon: (e) => `Ningún pedido coincide con «${e}».`,
		ningunUsuario: "Ningún usuario coincide.",
		sinRoles: "Sin roles.",
		sinDetalle: "Sin detalle de productos.",
		producto: "Producto",
		cantidad: "Cantidad",
		precio: "Precio",
		subtotal: "Subtotal",
		id: "ID",
		prenda: "Prenda",
		estado: "Estado",
		cliente: "Cliente",
		fecha: "Fecha",
		campana: "Campaña",
		desc: "Desc. empleado",
		moneda: "Moneda",
		total: "Total",
		todos: "Todos",
		todasCampanas: "Todas las campañas",
		buscarAdmin: "Busca pedido, prenda, cliente, estado, campaña, moneda…",
		buscarMios: "Busca por pedido, producto, estado, campaña…",
		buscarAria: "Buscar pedidos",
		limpiar: "Borrar búsqueda",
		nPedidos: (e) => `${e} pedido${e === 1 ? "" : "s"}`,
		nDeM: (e, t) => `${e} de ${t} pedidos`,
		entregados: (e) => `${e} entregados`,
		ingresos: "Ingresos",
		enCampana: "En campaña",
		delTotal: (e) => `${e} % del total`,
		usuarios: "Usuarios",
		nSesiones: (e) => `${e} sesiones`,
		actualizar: "Actualizar lista",
		demo: "Simular pedido de Compra",
		reset: "Restaurar datos de ejemplo",
		pedidosDe: (e) => `Pedidos de ${e}`,
		campanaActiva: "Campaña activa",
		campanaSub: "Los pedidos que lleguen ahora se guardan con esta campaña.",
		ocultar: "Ocultar cartel",
		catalogoEn: "Catálogo en",
		verProductos: (e) => `Ver productos de ${e}`,
		carrito: (e) => `Tienes un carrito sin terminar · ${e} unidad${e === 1 ? "" : "es"}`,
		carritoTotal: (e) => `Total: ${e}.`,
		carritoSub: "Termina la compra en el carrito para que aparezca aquí.",
		enCurso: "Pedido en curso",
		enCursoSub: (e, t) => `${e} unidad${e === 1 ? "" : "es"} · ${t}. Aparecerá aquí al confirmarlo.`,
		mirando: (e) => `Estás mirando ${e}`,
		yaPedido: (e) => `Ya lo pediste en ${e}.`,
		noPedido: "Todavía no lo has pedido.",
		enTienda: (e) => e ? `Está en ${e} pedido${e === 1 ? "" : "s"} de la tienda.` : "Nadie lo ha pedido todavía.",
		estados: {
			pagado: "pagado",
			preparando: "preparando",
			"en reparto": "en reparto",
			entregado: "entregado"
		}
	},
	en: {
		misPedidos: "My orders",
		panel: "Data panel",
		panelSub: "Store orders, campaigns, users and sessions",
		tusPedidos: "Your orders",
		pedidos: "Orders",
		clientes: "Customers",
		deIdentidad: "received from Identity",
		porCampana: "Orders by campaign",
		roles: "Roles and permissions",
		sesiones: "Latest sessions",
		permisos: "Permissions",
		rol: "Role",
		inicio: "Start",
		modo: "Mode",
		nombre: "Name",
		correo: "Email",
		correosOcultos: "Emails are masked in the panel.",
		sinSesion: "Signed out: the list is empty. Sign in to see your orders.",
		aunNo: "You have no orders yet.",
		ninguno: "No orders match.",
		sinPedidos: "No orders yet.",
		ningunoCon: (e) => `No orders match “${e}”.`,
		ningunUsuario: "No users match.",
		sinRoles: "No roles.",
		sinDetalle: "No product details.",
		producto: "Product",
		cantidad: "Quantity",
		precio: "Price",
		subtotal: "Subtotal",
		id: "ID",
		prenda: "Item",
		estado: "Status",
		cliente: "Customer",
		fecha: "Date",
		campana: "Campaign",
		desc: "Staff disc.",
		moneda: "Currency",
		total: "Total",
		todos: "All",
		todasCampanas: "All campaigns",
		buscarAdmin: "Search order, item, customer, status, campaign, currency…",
		buscarMios: "Search by order, product, status, campaign…",
		buscarAria: "Search orders",
		limpiar: "Clear search",
		nPedidos: (e) => `${e} order${e === 1 ? "" : "s"}`,
		nDeM: (e, t) => `${e} of ${t} orders`,
		entregados: (e) => `${e} delivered`,
		ingresos: "Revenue",
		enCampana: "In a campaign",
		delTotal: (e) => `${e} % of total`,
		usuarios: "Users",
		nSesiones: (e) => `${e} sessions`,
		actualizar: "Refresh list",
		demo: "Simulate an order from Checkout",
		reset: "Restore sample data",
		pedidosDe: (e) => `Orders of ${e}`,
		campanaActiva: "Active campaign",
		campanaSub: "Orders placed now are saved with this campaign.",
		ocultar: "Hide banner",
		catalogoEn: "Catalogue in",
		verProductos: (e) => `Show products of ${e}`,
		carrito: (e) => `You have an unfinished cart · ${e} item${e === 1 ? "" : "s"}`,
		carritoTotal: (e) => `Total: ${e}.`,
		carritoSub: "Finish checking out and the order will show up here.",
		enCurso: "Order in progress",
		enCursoSub: (e, t) => `${e} item${e === 1 ? "" : "s"} · ${t}. It will appear here once confirmed.`,
		mirando: (e) => `You are looking at ${e}`,
		yaPedido: (e) => `You already ordered it in ${e}.`,
		noPedido: "You have not ordered it yet.",
		enTienda: (e) => e ? `It is in ${e} store order${e === 1 ? "" : "s"}.` : "Nobody has ordered it yet.",
		estados: {
			pagado: "paid",
			preparando: "preparing",
			"en reparto": "out for delivery",
			entregado: "delivered"
		}
	}
}, k = (e) => O[String(e || "es").slice(0, 2).toLowerCase()] || O.en, A = (e, t) => {
	let n = Date.parse(String(e || "").slice(0, 10) + "T12:00:00Z");
	if (Number.isNaN(n)) return String(e || "—");
	try {
		return new Date(n).toLocaleDateString(t || "es", {
			day: "numeric",
			month: "short",
			year: "numeric"
		});
	} catch {
		return String(e);
	}
}, j = (e, t) => t == null ? [] : e.filter((e) => e.userId === t).sort((e, t) => String(t.creadoEn || t.fecha).localeCompare(String(e.creadoEn || e.fecha)) || String(t.id).localeCompare(String(e.id))), M = (e, t) => {
	let n = j(e, t);
	return {
		usuarioId: t ?? null,
		totalPedidos: n.length,
		ultimoPedidoId: n[0]?.id ?? null,
		momento: (/* @__PURE__ */ new Date()).toISOString()
	};
}, N = "ucjc-datos-alt2:revisiones", P = /* @__PURE__ */ new Map();
function F(e) {
	let t = e == null ? "null" : `u:${e}`, n = {};
	try {
		n = JSON.parse(localStorage.getItem(N) || "{}") || {};
	} catch {}
	let r = Math.max(P.get(t) || 0, Number(n[t]) || 0) + 1;
	P.set(t, r);
	try {
		localStorage.setItem(N, JSON.stringify({
			...n,
			[t]: r
		}));
	} catch {}
	return r;
}
var I = class extends HTMLElement {
	static get observedAttributes() {
		return ["modo", "pedido-id"];
	}
	constructor() {
		super(), this.attachShadow({ mode: "open" }), this._usuarioId = null, this._onPedido = (e) => this._recibirPedido(e.detail), this._onSesion = (e) => this._recibirSesion(e.detail), this._campana = null, this._onCampana = (e) => this._recibirCampana(e.detail), this._onMoneda = (e) => {
			this._monedaCatalogo = c(e.detail?.moneda), this.render();
		}, this._monedaCatalogo = null, this._cartelOculto = !1, this._abiertos = /* @__PURE__ */ new Set(), this._q = "", this._estado = "todos", this._camp = "todas", this._cache = null, this._rseq = 0, this._prefs = {
			idioma: "es",
			densidad: "comoda"
		}, this._carrito = null, this._carritoV2 = !1, this._seleccion = null, this._checkout = null, this._onCarrito = (e) => this._recibirCarrito(e.detail), this._onCarrito2 = (e) => this._recibirCarrito2(e.detail), this._onPreferencias = (e) => this._recibirPreferencias(e.detail), this._onSeleccion = (e) => this._recibirSeleccion(e.detail), this._onCheckout = (e) => this._recibirCheckout(e.detail), this._canal = null;
	}
	connectedCallback() {
		window.ucjcCampus?.version !== "1" && console.warn("[datos] sin campus: se usan los valores de reserva");
		let e = (e, t) => window.ucjcCampus?.version === "1" ? window.ucjcCampus.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
		this._bajas = [
			e(D.pedido1, this._onPedido),
			e(D.sesion, this._onSesion),
			e(D.campana, this._onCampana),
			e(D.pedido2, this._onPedido),
			e(D.moneda, this._onMoneda),
			e(D.carrito, this._onCarrito),
			e(D.carrito2, this._onCarrito2),
			e(D.preferencias, this._onPreferencias),
			e(D.seleccion, this._onSeleccion),
			e(D.checkout, this._onCheckout)
		], [
			"ucjc-compra",
			"ucjc-identidad",
			"ucjc-descubrimiento"
		].forEach((e) => {
			customElements.get(e) || customElements.whenDefined(e).then(() => setTimeout(() => this.isConnected && this._anunciarLista("carga"), 0));
		}), typeof BroadcastChannel < "u" && (this._canal = new BroadcastChannel("ucjc-datos-alt2"), this._canal.onmessage = () => this.render());
		try {
			let e = JSON.parse(sessionStorage.getItem("ucjc-datos-sesion") || "null");
			e?.id && (this._usuarioId = e.id);
		} catch {}
		this._iniciar();
	}
	disconnectedCallback() {
		(this._bajas || []).forEach((e) => e()), this._bajas = [], this._canal?.close(), this._canal = null;
	}
	get _t() {
		return k(this._prefs.idioma);
	}
	_emitir(e, t) {
		window.ucjcCampus?.version === "1" ? window.ucjcCampus.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
	}
	async _anunciarLista(e, t = this._usuarioId) {
		let n = t == null ? [] : await a.todos("pedidos");
		if (t !== this._usuarioId) return;
		let r = M(n, t);
		this._emitir(D.lista, r), this._emitir(D.lista2, {
			...r,
			causa: e,
			revision: F(t)
		});
	}
	_recibirCarrito(e = {}) {
		this._carritoV2 || this._ponerCarrito(e, null);
	}
	_recibirCarrito2(e = {}) {
		s.includes(e.moneda) && Array.isArray(e.lineas) && (this._carritoV2 = !0, this._ponerCarrito(e, e.moneda));
	}
	_ponerCarrito(e, t) {
		let n = Number(e.totalLineas) || 0;
		this._carrito = n > 0 ? {
			totalLineas: n,
			lineas: Array.isArray(e.lineas) ? e.lineas : [],
			moneda: t
		} : null, n || (this._checkout = null), this.render();
	}
	_recibirPreferencias(e = {}) {
		let t = String(e.idioma || "es").slice(0, 8), n = e.densidad === "compacta" ? "compacta" : "comoda";
		this._prefs = {
			idioma: t,
			densidad: n
		}, l = t, this.setAttribute("lang", t), this.toggleAttribute("data-compacta", n === "compacta"), this.render();
	}
	_recibirSeleccion(e = {}) {
		this._seleccion = e.productoId ? {
			productoId: String(e.productoId),
			nombre: String(e.nombre ?? e.productoId),
			precio: e.precio
		} : null, this.render();
	}
	_recibirCheckout(e = {}) {
		let t = Number(e.totalLineas) || 0;
		this._checkout = t > 0 ? {
			totalLineas: t,
			totalImporte: Number(e.totalImporte) || 0,
			moneda: c(e.moneda)
		} : null, this.render();
	}
	_avisar() {
		try {
			this._canal?.postMessage("cambio");
		} catch {}
	}
	_recibirCampana(e = {}) {
		this._campana = e.activa && e.etiqueta ? {
			codigo: String(e.codigo || ""),
			etiqueta: String(e.etiqueta)
		} : null, this._cartelOculto = !1, this.render();
	}
	attributeChangedCallback() {
		this.isConnected && this.render();
	}
	async _iniciar() {
		await r(o), await r(() => a.guardar("sesiones", {
			inicio: (/* @__PURE__ */ new Date()).toISOString(),
			modo: this.getAttribute("modo") || "admin"
		})), this._avisar();
		let e = this._usuarioId;
		await this.render(), await this._anunciarLista("carga", e);
	}
	_recibirPedido(e = {}) {
		if (!e.pedidoId) return Promise.resolve();
		let t = !0;
		return r(async () => {
			let n = Array.isArray(e.lineas) ? e.lineas : [], r = n[0] ? n[0].nombre + (n.length > 1 ? ` y ${n.length - 1} más` : "") : "—", i = e.creadoEn || (/* @__PURE__ */ new Date()).toISOString(), o = i.slice(0, 10), s = (await a.todos("pedidos")).find((t) => t.id === e.pedidoId);
			t = !s;
			let l = typeof e.campaña == "string" && e.campaña ? {
				codigo: e.campaña,
				etiqueta: (p[Object.keys(p).find((t) => e.campaña.startsWith(t))] || { etiqueta: e.campaña }).etiqueta
			} : null;
			await a.guardarPedido({
				estado: "pagado",
				...s,
				fecha: s?.fecha || o,
				creadoEn: s?.creadoEn || i,
				campana: l || s?.campana || this._campana || m(o),
				id: e.pedidoId,
				total: e.total ?? s?.total ?? 0,
				moneda: e.moneda ? c(e.moneda) : s?.moneda || "EUR",
				userId: e.usuarioId ?? s?.userId ?? this._usuarioId ?? null,
				prenda: r,
				lineas: n.length ? n : s?.lineas || []
			});
		}).then(async () => {
			this._checkout = null, this._avisar(), await this.render(), t && e.usuarioId != null && e.usuarioId === this._usuarioId && await this._anunciarLista("pedido", e.usuarioId);
		});
	}
	async _recibirSesion(e = {}) {
		let t = this._usuarioId;
		if (!e.autenticado) {
			this._usuarioId = null, this._abiertos.clear(), this._q = "", this._checkout = null;
			try {
				sessionStorage.removeItem("ucjc-datos-sesion");
			} catch {}
			await this.render(), await this._anunciarLista(t == null ? "carga" : "logout", null);
			return;
		}
		let n = e.usuario?.id ?? null;
		this._usuarioId = n;
		try {
			sessionStorage.setItem("ucjc-datos-sesion", JSON.stringify({ id: this._usuarioId }));
		} catch {}
		e.usuario?.id && (await r(() => a.guardar("usuarios", {
			id: e.usuario.id,
			nombre: e.usuario.nombre || e.usuario.id,
			email: e.usuario.email || "",
			rol: "cliente"
		})), this._avisar()), await this.render(), await this._anunciarLista(n === t ? "carga" : "login", n);
	}
	async render() {
		let e = this.getAttribute("modo") || "admin", t = ++this._rseq, [n, r, i, o] = await Promise.all([
			a.todos("pedidos"),
			a.todos("usuarios"),
			a.todos("roles"),
			a.todos("sesiones")
		]);
		if (t !== this._rseq || !this.isConnected) return;
		n.sort((e, t) => String(t.creadoEn || t.fecha).localeCompare(String(e.creadoEn || e.fecha)) || String(t.id).localeCompare(String(e.id))), this._cache = {
			pedidos: n,
			usuarios: r,
			roles: i,
			sesiones: o,
			modo: e
		};
		let s = e === "admin" ? this._vistaAdmin() : this._vistaPedido(), c = this.shadowRoot.activeElement?.matches?.("[data-buscar]");
		if (this.shadowRoot.innerHTML = `<style>${C}</style><div class="wrap">${s}</div>`, this._enlazar(), this._pintarResultados(), c) {
			let e = this.shadowRoot.querySelector("[data-buscar]");
			e.focus(), e.setSelectionRange(e.value.length, e.value.length);
		}
	}
	_enlazar() {
		let e = this.shadowRoot;
		e.querySelectorAll("[data-accion]").forEach((e) => e.addEventListener("click", () => this._accion(e.dataset.accion)));
		let t = e.querySelector("[data-buscar]");
		t?.addEventListener("input", () => {
			this._q = t.value, this._pintarResultados();
		}), t?.addEventListener("keydown", (e) => {
			e.key === "Escape" && (t.value = "", this._q = "", this._pintarResultados());
		}), e.querySelector("[data-limpiar]")?.addEventListener("click", () => {
			t.value = "", this._q = "", this._pintarResultados(), t.focus();
		}), e.querySelectorAll("[data-estado]").forEach((t) => t.addEventListener("click", () => {
			this._estado = t.dataset.estado, e.querySelectorAll("[data-estado]").forEach((e) => e.setAttribute("aria-pressed", String(e === t))), this._pintarResultados();
		})), e.querySelector("[data-campana]")?.addEventListener("change", (e) => {
			this._camp = e.target.value, this._pintarResultados();
		}), e.querySelector("[data-ocultar-cartel]")?.addEventListener("click", () => {
			this._cartelOculto = !0, this.render();
		}), e.addEventListener("click", (e) => {
			let t = e.target.closest?.("[data-abrir]");
			if (!t) return;
			let n = t.dataset.abrir;
			this._abiertos.has(n) ? this._abiertos.delete(n) : this._abiertos.add(n), this._pintarResultados();
		});
	}
	filtrarPedidos(e, t) {
		let n = T(this._q).trim(), r = (e) => t.find((t) => t.id === e)?.nombre ?? "", i = this._t;
		return e.filter((e) => {
			if (this._estado !== "todos" && T(e.estado) !== T(this._estado)) return !1;
			let t = h(e), a = Object.keys(p).find((e) => String(t.codigo || "").startsWith(e)) || "normal";
			if (this._camp !== "todas" && a !== this._camp) return !1;
			if (!n) return !0;
			let o = T([
				e.id,
				e.prenda,
				r(e.userId),
				e.userId,
				e.estado,
				i.estados[T(e.estado)] || "",
				t.etiqueta,
				c(e.moneda),
				e.fecha,
				A(e.fecha, this._prefs.idioma),
				e.total,
				...(e.lineas || []).map((e) => e.nombre)
			].join(" "));
			return n.split(/\s+/).every((e) => o.includes(e));
		});
	}
	_resaltar(e) {
		let t = _(e), n = this._q.trim();
		if (!n) return t;
		let r = t;
		return n.split(/\s+/).filter(Boolean).forEach((e) => {
			let t = RegExp(`(${_(e).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
			r = r.replace(t, "<mark>$1</mark>");
		}), r;
	}
	_pintarResultados() {
		if (!this._cache) return;
		let { pedidos: e, usuarios: t, modo: n } = this._cache, r = this.shadowRoot, i = this._t, a = n === "admin" ? e : this._pedidosPropios(), o = this.filtrarPedidos(a, t), s = r.querySelector("[data-filas]");
		s && (s.innerHTML = n === "admin" ? this._filasPedidos(o, t) : this._filasPropias(o));
		let c = r.querySelector("[data-cuenta]");
		c && (c.textContent = this._q || this._estado !== "todos" || this._camp !== "todas" ? i.nDeM(o.length, a.length) : i.nPedidos(a.length));
		let l = r.querySelector("[data-limpiar]");
		l && (l.hidden = !this._q);
		let u = r.querySelector("[data-usuarios]");
		if (u) {
			let e = T(this._q).trim();
			u.innerHTML = t.filter((t) => !e || e.split(/\s+/).every((e) => T(`${t.id} ${t.nombre} ${t.rol}`).includes(e))).map((e) => `<tr><td class="id">${this._resaltar(e.id)}</td><td>${this._resaltar(e.nombre)}</td><td>${_(w(e.email))}</td><td><span class="rol">${this._resaltar(e.rol)}</span></td></tr>`).join("") || `<tr><td colspan="4" class="vacio">${_(i.ningunUsuario)}</td></tr>`;
		}
	}
	_buscador(e) {
		let t = this._t, n = Object.entries(p).map(([e, t]) => `<option value="${e}" ${this._camp === e ? "selected" : ""}>${_(t.etiqueta)}</option>`).join("");
		return `
      <div class="buscador" role="search">
        <label class="caja-busqueda">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="search" data-buscar placeholder="${_(e)}" aria-label="${_(t.buscarAria)}" value="${_(this._q)}">
        </label>
        <div class="filtros" role="group" aria-label="${_(t.estado)}">
          ${["todos", ...E].map((e) => {
			let n = e === "todos" ? t.todos : t.estados[e];
			return `<button type="button" class="filtro" data-estado="${e}" aria-pressed="${this._estado === e}">${_(n[0].toUpperCase() + n.slice(1))}</button>`;
		}).join("")}
        </div>
        <select data-campana aria-label="${_(t.campana)}"><option value="todas">${_(t.todasCampanas)}</option>${n}</select>
      </div>`;
	}
	async _accion(e) {
		if (e === "demo") {
			let e = (await a.todos("pedidos")).length + 123;
			await this._recibirPedido({
				pedidoId: `PED-${e}`,
				usuarioId: this._usuarioId || "u-demo",
				creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
				total: +(10 + Math.random() * 50).toFixed(2),
				lineas: [{
					productoId: "prod-101",
					nombre: "Camiseta UCJC",
					precio: 19.99,
					cantidad: 1
				}]
			});
		} else e === "reset" ? (await r(async () => {
			for (let e of [
				"pedidos",
				"usuarios",
				"roles",
				"sesiones"
			]) await a.borrarTodo(e);
			await o();
		}), this._avisar(), await this.render(), await this._anunciarLista("carga")) : e === "actualizar" && (await this.render(), await this._anunciarLista("carga"));
	}
	_badge(e) {
		let t = String(e).toLowerCase().replace(/\s+/g, "-");
		return `<span class="estado ${[
			"pagado",
			"preparando",
			"en-reparto",
			"entregado"
		].includes(t) ? `e-${t}` : "e-otro"}">${this._resaltar(this._t.estados[T(e)] || e)}</span>`;
	}
	_chipCampana(e) {
		let t = h(e);
		return `<span class="campana ${g(t)}">${this._resaltar(t.etiqueta)}</span>`;
	}
	_fecha(e) {
		return this._resaltar(A(e.fecha, this._prefs.idioma));
	}
	_avisoCampana() {
		return this._monedaCatalogo ? `<div class="camp-activa">${_(this._t.catalogoEn)} <span class="moneda">${_(this._monedaCatalogo)}</span></div>` : "";
	}
	_cartel() {
		if (!this._campana || this._cartelOculto) return "";
		let e = this._t;
		return `<div class="cartel" role="status">
      <div><p class="cartel-eti">${_(e.campanaActiva)}</p><p class="cartel-tit">${_(this._campana.etiqueta)}</p>
      <p class="cartel-sub">${_(e.campanaSub)}</p></div>
      <button type="button" class="sec claro" data-ocultar-cartel>${_(e.ocultar)}</button></div>`;
	}
	_avisos() {
		let e = this._t, t = [];
		if (this._checkout) t.push(`<div class="aviso a-curso" role="status" data-aviso="checkout"><span class="punto" aria-hidden="true"></span><div><b>${_(e.enCurso)}</b><small>${_(e.enCursoSub(this._checkout.totalLineas, u(this._checkout.totalImporte, this._checkout.moneda)))}</small></div></div>`);
		else if (this._carrito) {
			let { lineas: n, moneda: r } = this._carrito, i = r ? `${e.carritoTotal(u(n.reduce((e, t) => e + (Number(t.precio) || 0) * (Number(t.cantidad) || 0), 0), r))} ` : "";
			t.push(`<div class="aviso a-carrito" role="status" data-aviso="carrito"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg><div><b>${_(e.carrito(this._carrito.totalLineas))}</b><small>${_(i)}${_(e.carritoSub)}</small></div></div>`);
		}
		if (this._seleccion && this._cache) {
			let { pedidos: n } = this._cache, r = (e) => (e.lineas || []).some((e) => String(e.productoId) === this._seleccion.productoId), i;
			if (this._usuarioId) {
				let t = j(n, this._usuarioId).filter(r).map((e) => e.id);
				i = t.length ? e.yaPedido(t.slice(0, 3).join(", ")) : e.noPedido;
			} else i = e.enTienda(n.filter(r).length);
			t.push(`<div class="aviso a-sel" role="status" data-aviso="seleccion"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><div><b>${_(e.mirando(this._seleccion.nombre))}</b><small>${_(i)}</small></div></div>`);
		}
		return t.length ? `<div class="avisos">${t.join("")}</div>` : "";
	}
	_filasPedidos(e, t) {
		let n = this._t;
		if (!e.length) return `<tr><td colspan="9" class="vacio">${_(this._q ? n.ningunoCon(this._q) : n.sinPedidos)}</td></tr>`;
		let r = (e) => t.find((t) => t.id === e)?.nombre ?? "—";
		return e.map((e) => `
      <tr class="${this._abiertos.has(e.id) ? "abierta" : ""}">
        <td class="id"><button type="button" class="abrir" data-abrir="${_(e.id)}" aria-expanded="${this._abiertos.has(e.id)}" aria-label="${_(n.verProductos(e.id))}">›</button>${this._resaltar(e.id)}</td>
        <td class="largo">${this._resaltar(e.prenda)}</td>
        <td>${this._badge(e.estado)}</td>
        <td>${this._resaltar(r(e.userId))}</td>
        <td>${this._fecha(e)}</td>
        <td>${this._chipCampana(e)}</td>
        <td class="num">${e.descuentoEmpleado ? _(e.descuentoEmpleado) + " %" : "—"}</td>
        <td><span class="moneda">${this._resaltar(c(e.moneda))}</span></td>
        <td class="num total">${u(e.total, e.moneda)}</td>
      </tr>${this._filaDetalle(e, 9)}`).join("");
	}
	_filaDetalle(e, t) {
		if (!this._abiertos.has(e.id)) return "";
		let n = this._t, r = e.lineas || [];
		return `<tr class="detalle"><td colspan="${t}">${r.length ? `<table class="lineas"><thead><tr><th>${_(n.producto)}</th><th class="num">${_(n.cantidad)}</th><th class="num">${_(n.precio)}</th><th class="num">${_(n.subtotal)}</th></tr></thead><tbody>${r.map((t) => `<tr><td>${this._resaltar(t.nombre)}</td><td class="num">${_(t.cantidad)}</td><td class="num">${u(t.precio, e.moneda)}</td><td class="num">${u((t.precio || 0) * (t.cantidad || 0), e.moneda)}</td></tr>`).join("")}</tbody></table>` : `<p class="vacio">${_(n.sinDetalle)}</p>`}</td></tr>`;
	}
	_pedidosPropios() {
		let { pedidos: e } = this._cache, t = this.getAttribute("pedido-id");
		return t ? e.filter((e) => e.id === `PED-${t}` || e.id === `#${t}` || e.id === t) : j(e, this._usuarioId);
	}
	_filasPropias(e) {
		let t = this._t;
		return e.length ? e.map((e) => `<tr class="${this._abiertos.has(e.id) ? "abierta" : ""}"><td class="id"><button type="button" class="abrir" data-abrir="${_(e.id)}" aria-expanded="${this._abiertos.has(e.id)}" aria-label="${_(t.verProductos(e.id))}">›</button>${this._resaltar(e.id)}</td><td class="largo">${this._resaltar(e.prenda)}</td><td>${this._badge(e.estado)}</td><td>${this._fecha(e)}</td><td>${this._chipCampana(e)}</td><td><span class="moneda">${this._resaltar(c(e.moneda))}</span></td><td class="num total">${u(e.total, e.moneda)}</td></tr>${this._filaDetalle(e, 7)}`).join("") : `<tr><td colspan="7" class="vacio">${_(this._usuarioId ? this._q ? t.ninguno : t.aunNo : t.sinSesion)}</td></tr>`;
	}
	_vistaPedido() {
		let e = this._t, t = this._usuarioId ? e.pedidosDe(this._usuarioId) : e.sinSesion;
		return `
      <header><div><p class="eyebrow">Datos B</p><h2>${_(e.misPedidos)}</h2><div class="sub">${_(t)}</div>${this._avisoCampana()}</div><span class="badge">DATOS B</span></header>
      ${this._cartel()}
      ${this._avisos()}
      ${this._buscador(e.buscarMios)}
      <div class="card"><div class="card-cab"><h3>${_(e.tusPedidos)}</h3><span class="cuenta" data-cuenta></span><button type="button" class="sec mini" data-accion="actualizar">${_(e.actualizar)}</button></div>
        <div class="tabla"><table>
          <thead><tr><th>${_(e.id)}</th><th>${_(e.prenda)}</th><th>${_(e.estado)}</th><th>${_(e.fecha)}</th><th>${_(e.campana)}</th><th>${_(e.moneda)}</th><th class="num">${_(e.total)}</th></tr></thead>
          <tbody data-filas></tbody>
        </table></div></div>`;
	}
	_reparto(e) {
		let t = {};
		e.forEach((e) => {
			let n = Object.keys(p).find((t) => String(h(e).codigo || "").startsWith(t)) || "normal";
			(t[n] ||= {
				tipo: n,
				total: 0
			}).total++;
		});
		let n = Math.max(1, ...Object.values(t).map((e) => e.total));
		return Object.values(t).sort((e, t) => t.total - e.total).map(({ tipo: e, total: t }) => `<div class="barra"><span class="campana ${p[e].clase}">${_(p[e].etiqueta)}</span><i><em style="width:${t / n * 100}%"></em></i><b>${t}</b></div>`).join("") || `<p class="vacio">${_(this._t.sinPedidos)}</p>`;
	}
	_misPedidosResumen(e, t) {
		let n = this._t, r = j(e, this._usuarioId), i = this._usuarioId ? t.find((e) => e.id === this._usuarioId)?.nombre || this._usuarioId : "", a = this._usuarioId ? r.length ? `<div class="mios-lista">${r.slice(0, 4).map((e) => `<div class="mio" data-mio="${_(e.id)}"><b>${_(e.id)}</b><span>${_(e.prenda)}</span>${this._badge(e.estado)}<strong>${u(e.total, e.moneda)}</strong><small>${_(A(e.fecha, this._prefs.idioma))}</small></div>`).join("")}</div>` : `<p class="vacio">${_(n.aunNo)}</p>` : `<p class="vacio" data-mis-vacio>${_(n.sinSesion)}</p>`;
		return `<div class="card mios" data-mis-pedidos><div class="card-cab"><h3>${_(n.misPedidos)}${i ? ` · ${_(i)}` : ""}</h3><span class="cuenta">${_(n.nPedidos(r.length))}</span><button type="button" class="sec mini" data-accion="actualizar">${_(n.actualizar)}</button></div>${a}</div>`;
	}
	_vistaAdmin() {
		let e = this._t, { pedidos: t, usuarios: n, roles: r, sesiones: i } = this._cache, a = d(t), o = t.filter((e) => !String(h(e).codigo || "").startsWith("normal")).length, s = t.filter((e) => T(e.estado) === "entregado").length;
		return `
      <header>
        <div><p class="eyebrow">Datos B · IndexedDB</p><h2>${_(e.panel)}</h2><div class="sub">${_(e.panelSub)}</div>${this._avisoCampana()}</div>
        <span class="badge">DATOS B</span>
      </header>
      ${this._cartel()}
      ${this._avisos()}
      ${this._misPedidosResumen(t, n)}
      <section class="kpis">
        <div class="kpi"><span>${_(e.pedidos)}</span><b>${t.length}</b><small>${_(e.entregados(s))}</small></div>
        <div class="kpi"><span>${_(e.ingresos)}</span><b class="multi">${a}</b></div>
        <div class="kpi"><span>${_(e.enCampana)}</span><b>${o}</b><small>${_(e.delTotal(t.length ? Math.round(o / t.length * 100) : 0))}</small></div>
        <div class="kpi"><span>${_(e.usuarios)}</span><b>${n.length}</b><small>${_(e.nSesiones(i.length))}</small></div>
      </section>
      ${this._buscador(e.buscarAdmin)}
      <div class="card">
        <div class="card-cab"><h3>${_(e.pedidos)}</h3><span class="cuenta" data-cuenta></span></div>
        <div class="tabla"><table>
          <thead><tr><th>${_(e.id)}</th><th>${_(e.prenda)}</th><th>${_(e.estado)}</th><th>${_(e.cliente)}</th><th>${_(e.fecha)}</th><th>${_(e.campana)}</th><th class="num">${_(e.desc)}</th><th>${_(e.moneda)}</th><th class="num">${_(e.total)}</th></tr></thead>
          <tbody data-filas></tbody>
        </table></div>
      </div>
      <div class="grid2">
        <div class="card"><div class="card-cab"><h3>${_(e.porCampana)}</h3></div><div class="barras">${this._reparto(t)}</div></div>
        <div class="card">
          <div class="card-cab"><h3>${_(e.clientes)}</h3><span class="cuenta">${_(e.deIdentidad)}</span></div>
          <div class="tabla"><table><thead><tr><th>${_(e.id)}</th><th>${_(e.nombre)}</th><th>${_(e.correo)}</th><th>${_(e.rol)}</th></tr></thead>
          <tbody data-usuarios></tbody></table></div>
          <p class="nota">${_(e.correosOcultos)}</p>
        </div>
      </div>
      <div class="grid2">
        <div class="card">
          <div class="card-cab"><h3>${_(e.roles)}</h3></div>
          <div class="tabla"><table><thead><tr><th>${_(e.rol)}</th><th>${_(e.permisos)}</th></tr></thead>
          <tbody>${r.map((e) => `<tr><td><span class="rol">${_(e.nombre)}</span></td><td class="largo">${_((e.permisos || []).join(", "))}</td></tr>`).join("") || `<tr><td colspan="2" class="vacio">${_(e.sinRoles)}</td></tr>`}</tbody></table></div>
        </div>
        <div class="card">
          <div class="card-cab"><h3>${_(e.sesiones)}</h3></div>
          <div class="tabla"><table><thead><tr><th>#</th><th>${_(e.inicio)}</th><th>${_(e.modo)}</th></tr></thead>
          <tbody>${i.slice(-5).reverse().map((e) => `<tr><td class="id">${_(e.id)}</td><td>${_(new Date(e.inicio).toLocaleString(this._prefs.idioma))}</td><td>${_(e.modo)}</td></tr>`).join("")}</tbody></table></div>
        </div>
      </div>
      <div class="acciones">
        <button type="button" data-accion="demo">${_(e.demo)}</button>
        <button type="button" class="sec" data-accion="reset">${_(e.reset)}</button>
      </div>`;
	}
};
customElements.get("ucjc-pedidos") || customElements.define("ucjc-pedidos", I);
var L = {
	nombre: "datos",
	version: "0.8.0"
};
export { p as CAMPANAS, D as EVT, h as campanaDe, m as campanaDeFecha, a as datos, L as default, M as detalleLista, A as fechaEn, c as normalizarMoneda, j as pedidosDeUsuario, k as textosDe };
