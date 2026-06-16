/* =====================================================================
   MOTRAE · M5 · IA Integrada
   Asistente entrenado con el catálogo y procesos de la empresa.
   Hoy: motor de conocimiento local (reglas + datos del store).
   Mañana: reemplazar ai.respond() por una llamada a la API de Claude.
   Ver config/backend.js -> aiEndpoint.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;

  /* ---------- Motor de conocimiento (local) ---------- */
  const CROSS = {
    tornilleria: ["tuerca", "rondana", "herrajes"],
    lamina: ["tornilleria", "perfiles"],
    perfiles: ["tornilleria", "herrajes"],
    tuberia: ["herrajes", "perfiles"],
    acero: ["perfiles", "tornilleria"],
    herrajes: ["tornilleria"],
  };

  function searchCatalog(q) {
    const mats = ctx.scope(store.all("materials"));
    const t = q.toLowerCase();
    const catHit = ctx.CATEGORIES.find((c) => t.includes(c.value) || t.includes(c.label.toLowerCase()));
    let res = mats.filter((m) =>
      m.name.toLowerCase().includes(t) || m.sku.toLowerCase().includes(t) ||
      (m.specs || "").toLowerCase().includes(t) || (catHit && m.category === catHit.value));
    return { res, catHit };
  }

  function respond(q) {
    const t = q.toLowerCase().trim();
    // Saludos
    if (/^(hola|buenos|buenas|hey|qué onda|que onda)/.test(t))
      return { text: "¡Hola! Soy el asistente MOTRAE. Conozco el catálogo, los precios, el stock y las sucursales. ¿Buscas un material, disponibilidad o una recomendación de venta?" };

    // Sucursales
    if (/(sucursal|bodega|ubicaci)/.test(t)) {
      const b = store.all("branches");
      return { text: `Operamos ${b.length} ubicaciones: ${b.map((x) => x.name).join(", ")}. Cada una mantiene su propio inventario sincronizado en tiempo real.` };
    }
    // Residuos
    if (/(residuo|chatarra|rebaba|scrap|waste)/.test(t)) {
      const w = ctx.scope(store.all("waste"));
      const val = U.sum(w.filter((x) => x.status === "vendido"), "value");
      return { text: `Con WASTE 2 VALUE llevamos ${w.length} registros de residuos y ${U.money(val)} ya monetizados. Cada residuo se rastrea por sucursal y norma NOM aplicable. ¿Quieres que abra el módulo de Residuos?`, action: { label: "Abrir Residuos", route: "residuos" } };
    }
    // Bajo stock
    if (/(bajo stock|agot|reabast|falt|inventario bajo)/.test(t)) {
      const low = ctx.scope(store.all("materials")).filter((m) => m.stock <= m.minStock);
      if (!low.length) return { text: "Buenas noticias: ningún material está por debajo de su mínimo en la vista actual. 👌" };
      return { text: `Detecté ${low.length} material(es) por debajo del mínimo. Te recomiendo reabastecer pronto:`, products: low.slice(0, 4) };
    }
    // Precio
    if (/(precio|cuánto cuesta|cuanto cuesta|costo|cotiz)/.test(t)) {
      const { res } = searchCatalog(t);
      if (res.length) return { text: `Encontré ${res.length} resultado(s). Estos son los precios vigentes:`, products: res.slice(0, 4) };
    }
    // Búsqueda general en catálogo
    const { res, catHit } = searchCatalog(t);
    if (res.length) {
      const main = res[0];
      const crossCats = CROSS[main.category] || [];
      const cross = ctx.scope(store.all("materials")).filter((m) => m.id !== main.id && crossCats.some((c) => m.category.includes(c) || m.name.toLowerCase().includes(c))).slice(0, 2);
      let text = `Tenemos ${res.length} opción(es)${catHit ? " de " + catHit.label.toLowerCase() : ""} disponibles. ${main.stock > main.minStock ? "Hay stock suficiente." : "⚠️ Stock al límite, conviene reservar."}`;
      if (cross.length) text += ` 💡 Sugerencia de venta cruzada: quien compra "${main.name}" suele llevar también ${cross.map((c) => c.name).join(" y ")}.`;
      return { text, products: res.slice(0, 4) };
    }
    // Sin coincidencia
    return { text: "No encontré ese producto en el catálogo actual. Puedo ayudarte a buscar por acero, tornillería, perfiles, lámina, tubería o herrajes; o dar de alta el material desde el módulo Catálogo.", action: { label: "Ir al catálogo", route: "catalogo" } };
  }

  M.core.ai = { respond }; // expuesto para futura sustitución por API real

  /* ---------- UI del chat ---------- */
  function render(view) {
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M5", title: "IA Integrada MOTRAE", desc: "Asistente entrenado con el catálogo y los procesos de la empresa. Apoya al vendedor y al cliente final con disponibilidad, precios y sugerencias de venta cruzada." }));

    const shell = U.el(`<div class="ia-shell"></div>`);
    const chatCard = U.el(`<div class="card chat"></div>`);
    const log = U.el(`<div class="chat-log"></div>`);
    const suggestions = U.el(`<div class="suggestion-chips"></div>`);
    ["¿Tienes lámina galvanizada?", "Muéstrame bajo stock", "Precio de varilla 1/2\"", "¿Cuántas sucursales hay?", "Residuos monetizados"].forEach((s) => {
      const b = U.el(`<button>${U.escape(s)}</button>`); b.addEventListener("click", () => send(s)); suggestions.appendChild(b);
    });
    const inputBar = U.el(`<form class="chat-input"><input placeholder="Pregunta por un material, precio o disponibilidad…" autocomplete="off"><button class="btn btn-tech" type="submit">${icon("send")}</button></form>`);
    chatCard.append(log, suggestions, inputBar);

    const side = U.el(`<div class="flex-col gap-4"></div>`);
    side.appendChild(U.el(`<div class="card card-pad"><div class="flex items-center gap-3" style="margin-bottom:12px"><span class="stat-ico" style="width:40px;height:40px;margin:0;color:var(--aqua-glow)">${icon("ai")}</span><div><b>Conocimiento activo</b><div class="cell-sub">Sincronizado con el store</div></div></div>
      <dl class="dl"><dt>Materiales</dt><dd>${store.all("materials").length} SKU</dd><dt>Clientes</dt><dd>${store.all("clients").length}</dd><dt>Sucursales</dt><dd>${store.all("branches").length}</dd></dl></div>`));
    side.appendChild(U.el(`<div class="card card-pad"><b>Capacidades</b><div style="margin-top:10px">${["Disponibilidad en tiempo real", "Sugerencias de venta cruzada", "Alertas de reabastecimiento", "Soporte a vendedor y cliente"].map((c) => `<div style="display:flex;gap:8px;padding:5px 0" class="dim"><span style="color:var(--verde-zintro)">${icon("check")}</span>${c}</div>`).join("")}</div></div>`));
    side.appendChild(U.el(`<div class="card card-pad" style="border-color:var(--aqua-oscuro)"><div class="flex items-center gap-2" style="color:var(--aqua-glow);margin-bottom:6px">${icon("bolt")}<b>Listo para Claude</b></div><div class="cell-sub">El motor local puede sustituirse por la API de Claude configurando <span class="mono">aiEndpoint</span> en <span class="mono">config/backend.js</span> sin cambiar la interfaz.</div></div>`));

    shell.append(chatCard, side);
    view.appendChild(shell);

    function pushUser(text) { log.appendChild(U.el(`<div class="msg user"><span class="mini-avatar">${icon("user")}</span><div class="bubble">${U.escape(text)}</div></div>`)); log.scrollTop = log.scrollHeight; }
    function pushBot(payload) {
      const msg = U.el(`<div class="msg bot"><span class="mini-avatar">${icon("ai")}</span><div class="bubble"></div></div>`);
      const bubble = msg.querySelector(".bubble");
      bubble.innerHTML = U.escape(payload.text).replace(/\n/g, "<br>");
      (payload.products || []).forEach((p) => bubble.appendChild(U.el(`<div class="product-mini"><span class="thumb" style="width:34px;height:34px">${p.image}</span><div class="grow"><div class="cell-main" style="font-size:var(--fs-sm)">${U.escape(p.name)}</div><div class="cell-sub">${U.money(p.price)}/${p.unit} · stock ${p.stock}</div></div>${p.stock <= p.minStock ? UI.badge("bajo", "bad") : UI.badge("ok", "ok")}</div>`)));
      if (payload.action) { const b = U.el(`<button class="btn btn-ghost btn-sm" style="margin-top:10px">${U.escape(payload.action.label)} ${icon("chevron")}</button>`); b.addEventListener("click", () => router.go(payload.action.route)); bubble.appendChild(b); }
      log.appendChild(msg); log.scrollTop = log.scrollHeight;
    }
    function typing() { const t = U.el(`<div class="msg bot"><span class="mini-avatar">${icon("ai")}</span><div class="bubble typing"><span></span><span></span><span></span></div></div>`); log.appendChild(t); log.scrollTop = log.scrollHeight; return t; }

    function send(text) {
      if (!text.trim()) return;
      pushUser(text);
      inputBar.querySelector("input").value = "";
      const t = typing();
      setTimeout(() => { t.remove(); pushBot(respond(text)); }, 600 + Math.random() * 500);
    }

    inputBar.addEventListener("submit", (e) => { e.preventDefault(); send(inputBar.querySelector("input").value); });

    // mensaje de bienvenida
    pushBot({ text: "¡Hola! Soy el asistente inteligente de MOTRAE. Estoy entrenado con tu catálogo, precios, stock y sucursales. Pregúntame por un material o usa una sugerencia 👇" });
  }

  router.register("ia", { title: "IA Integrada", icon: "ai", render });
})(window.MOTRAE);
