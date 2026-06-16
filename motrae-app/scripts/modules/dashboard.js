/* =====================================================================
   MOTRAE · Dashboard (M6 resumen ejecutivo) — "La solución MOTRAE"
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;

  function metrics() {
    const sales = ctx.scope(store.all("sales"));
    const materials = ctx.scope(store.all("materials"));
    const waste = ctx.scope(store.all("waste"));
    const last30 = sales.filter((s) => Date.now() - new Date(s.date) < 30 * 864e5);
    const prev30 = sales.filter((s) => { const d = Date.now() - new Date(s.date); return d >= 30 * 864e5 && d < 60 * 864e5; });
    const rev = U.sum(last30, "total"), prevRev = U.sum(prev30, "total");
    const stockValue = materials.reduce((a, m) => a + m.price * m.stock, 0);
    const lowStock = materials.filter((m) => m.stock <= m.minStock);
    const wasteValue = U.sum(waste, "value");
    const growth = prevRev ? Math.round(((rev - prevRev) / prevRev) * 100) : 0;
    return { sales, materials, waste, last30, rev, stockValue, lowStock, wasteValue, growth };
  }

  function salesByBranch() {
    const sales = ctx.scope(store.all("sales")).filter((s) => Date.now() - new Date(s.date) < 30 * 864e5);
    const branches = ctx.isAll() ? store.all("branches") : [ctx.branch()];
    return branches.map((b) => ({ name: b.name.split(" ")[0], total: U.sum(sales.filter((s) => s.branchId === b.id), "total") }));
  }

  function salesByCategory() {
    const sales = ctx.scope(store.all("sales"));
    const cats = {};
    sales.forEach((s) => { cats[s.category] = (cats[s.category] || 0) + s.total; });
    return Object.entries(cats).map(([k, v]) => ({ label: ctx.catLabel(k), value: v })).sort((a, b) => b.value - a.value);
  }

  function render(view) {
    const m = metrics();
    const role = ctx.role();
    const roleLabel = { vendedor: "Vendedor", gerente: "Gerente", direccion: "Dirección", admin: "Administrador" }[role];

    /* Hero */
    view.appendChild(U.el(`
      <div class="hero">
        <div class="eyebrow">Plataforma de Inteligencia Operativa · Aceros</div>
        <h1>La solución MOTRAE</h1>
        <p>Centraliza sucursales y bodegas, digitaliza el catálogo de materiales, automatiza envíos y cobros, y monetiza tus residuos metálicos — con inteligencia artificial integrada al conocimiento de tu empresa.</p>
        <div class="solution-chips">
          ${chip("Personalización por sucursal y perfil")}
          ${chip("Catálogo digital en tiempo real")}
          ${chip("Mapeo geográfico y tarifas automáticas")}
          ${chip("IA integrada")}
          ${chip("DELTA OPS · 7 pilares")}
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" data-go="catalogo">${icon("catalog")} Ver catálogo</button>
          <button class="btn btn-tech" data-go="ia">${icon("ai")} Abrir asistente IA</button>
          <button class="btn btn-ghost" data-go="deltaops">${icon("delta")} Diagnóstico DELTA OPS</button>
        </div>
      </div>`));

    /* KPIs */
    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Ventas (30 días)", value: U.moneyCompact(m.rev), icon: "money", trend: `${Math.abs(m.growth)}%`, trendDir: m.growth >= 0 ? "up" : "down", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: "Valor de inventario", value: U.moneyCompact(m.stockValue), icon: "inventory", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Alertas de bajo stock", value: m.lowStock.length, icon: "bell", accent: "var(--rojo-oxido-2)" }),
      UI.statCard({ label: "Residuos monetizados", value: U.moneyCompact(m.wasteValue), icon: "recycle", accent: "var(--verde-zintro)" }),
    ].join("");
    view.appendChild(kpis);

    /* Charts */
    const charts = U.el(`<div class="grid" style="grid-template-columns: 1.4fr 1fr; gap:var(--sp-4); margin-bottom:var(--sp-5)"></div>`);
    charts.appendChild(barCard());
    charts.appendChild(donutCard());
    view.appendChild(charts);

    /* Low stock + activity */
    const bottom = U.el(`<div class="grid grid-2"></div>`);
    bottom.appendChild(lowStockCard(m.lowStock));
    bottom.appendChild(activityCard(m.last30));
    view.appendChild(bottom);

    /* nav buttons */
    U.qsa("[data-go]", view).forEach((b) => b.addEventListener("click", () => router.go(b.dataset.go)));

    function chip(t) { return `<span class="chip">${icon("check")}${U.escape(t)}</span>`; }
  }

  function barCard() {
    const data = salesByBranch();
    const max = Math.max(1, ...data.map((d) => d.total));
    const card = U.el(`<div class="card"><div class="card-head"><div><h3>Ventas por sucursal</h3><div class="sub">Últimos 30 días</div></div><span class="badge info">Tiempo real</span></div><div class="card-pad"></div></div>`);
    const body = card.querySelector(".card-pad");
    const bars = U.el(`<div class="bars"></div>`);
    data.forEach((d, i) => {
      bars.appendChild(U.el(`<div class="bar-col">
        <div style="font-size:var(--fs-xs);color:var(--text-dim);font-weight:600">${U.moneyCompact(d.total)}</div>
        <div class="bar ${i % 2 ? "alt" : ""}" style="height:${(d.total / max) * 100}%"></div>
        <div class="bar-lbl">${U.escape(d.name)}</div>
      </div>`));
    });
    body.appendChild(bars);
    return card;
  }

  function donutCard() {
    const data = salesByCategory();
    const total = U.sum(data, "value") || 1;
    const palette = ["#0E8C97", "#B5471F", "#4FB39A", "#CDBA98", "#18C0CE", "#1C5340"];
    let acc = 0;
    const segs = data.map((d, i) => {
      const frac = d.value / total; const dash = frac * 360; const seg = { d, color: palette[i % palette.length], start: acc, dash }; acc += dash; return seg;
    });
    const grad = segs.map((s) => `${s.color} ${U.round(s.start, 1)}deg ${U.round(s.start + s.dash, 1)}deg`).join(", ");
    const card = U.el(`<div class="card"><div class="card-head"><h3>Mix por categoría</h3></div><div class="card-pad"></div></div>`);
    const body = card.querySelector(".card-pad");
    const wrap = U.el(`<div class="donut-wrap"></div>`);
    wrap.appendChild(U.el(`<div class="donut" style="border-radius:50%;background:conic-gradient(${grad});mask:radial-gradient(circle 42px at center, transparent 98%, #000 100%);-webkit-mask:radial-gradient(circle 42px at center, transparent 98%, #000 100%)"></div>`));
    const legend = U.el(`<div class="donut-legend grow"></div>`);
    segs.forEach((s) => legend.appendChild(U.el(`<div class="li"><i style="background:${s.color}"></i><span>${U.escape(s.d.label)}</span><b>${U.pct((s.d.value / total) * 100)}</b></div>`)));
    wrap.appendChild(legend);
    body.appendChild(wrap);
    return card;
  }

  function lowStockCard(low) {
    const card = U.el(`<div class="card"><div class="card-head"><div class="flex items-center gap-3"><span class="stat-ico" style="width:34px;height:34px;margin:0;color:var(--rojo-oxido-2)">${icon("bell")}</span><div><h3>Alertas de bajo stock</h3><div class="sub">Reabastecimiento sugerido</div></div></div><span class="badge bad">${low.length} alertas</span></div></div>`);
    if (!low.length) { card.appendChild(U.el(UI.empty("Inventario saludable", "Ningún material por debajo del mínimo.", "check"))); return card; }
    const list = U.el(`<div style="padding:var(--sp-2) 0"></div>`);
    low.slice(0, 6).forEach((mt) => {
      const pct = U.clamp((mt.stock / mt.minStock) * 100, 0, 100);
      list.appendChild(U.el(`
        <div style="display:flex;align-items:center;gap:14px;padding:12px var(--sp-5);border-bottom:1px solid var(--border-soft)">
          <span class="thumb">${mt.image}</span>
          <div class="grow" style="min-width:0">
            <div class="cell-main" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${U.escape(mt.name)}</div>
            <div class="cell-sub">${ctx.branchName(mt.branchId)} · ${U.escape(mt.sku)}</div>
          </div>
          <div style="text-align:right;min-width:90px">
            <div class="cell-main" style="color:var(--rojo-oxido-2)">${mt.stock} / ${mt.minStock}</div>
            ${UI.meter(pct, pct < 50 ? "bad" : "warn")}
          </div>
        </div>`));
    });
    card.appendChild(list);
    return card;
  }

  function activityCard(sales) {
    const card = U.el(`<div class="card"><div class="card-head"><div class="flex items-center gap-3"><span class="stat-ico" style="width:34px;height:34px;margin:0;color:var(--aqua-glow)">${icon("cart")}</span><div><h3>Actividad reciente de ventas</h3><div class="sub">Operaciones del periodo</div></div></div></div></div>`);
    const recent = sales.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
    if (!recent.length) { card.appendChild(U.el(UI.empty("Sin actividad", "Aún no hay ventas en el periodo."))); return card; }
    const list = U.el(`<div style="padding:var(--sp-2) 0"></div>`);
    recent.forEach((s) => {
      list.appendChild(U.el(`
        <div style="display:flex;align-items:center;gap:14px;padding:12px var(--sp-5);border-bottom:1px solid var(--border-soft)">
          <span class="thumb" style="font-size:14px">${icon("cart")}</span>
          <div class="grow" style="min-width:0">
            <div class="cell-main">${U.escape(ctx.clientName(s.clientId))}</div>
            <div class="cell-sub">${ctx.catLabel(s.category)} · ${ctx.branchName(s.branchId)} · ${U.relative(s.date)}</div>
          </div>
          <div style="text-align:right">
            <div class="cell-main">${U.money(s.total)}</div>
            ${UI.badge(s.status, s.status === "pagado" ? "ok" : "warn")}
          </div>
        </div>`));
    });
    card.appendChild(list);
    return card;
  }

  router.register("dashboard", { title: "Resumen", icon: "dashboard", render });
})(window.MOTRAE);
