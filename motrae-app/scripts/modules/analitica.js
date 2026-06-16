/* =====================================================================
   MOTRAE · M6 · Analítica y Ventas
   Dashboard por rol (vendedor/gerente/dirección), KPIs en tiempo real,
   seguimiento de ventas con permisos por nivel.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "sales";

  function saleSchema() {
    return [
      { name: "clientId", label: "Cliente", type: "select", required: true, options: store.all("clients").map((c) => ({ value: c.id, label: c.name })) },
      { name: "branchId", label: "Sucursal", type: "select", options: ctx.branchOptions() },
      { name: "category", label: "Categoría", type: "select", options: ctx.CATEGORIES },
      { name: "items", label: "Piezas / partidas", type: "number", min: 1 },
      { name: "total", label: "Total (MXN)", type: "currency", required: true, min: 0 },
      { name: "status", label: "Estatus", type: "select", options: ["pagado", "pendiente"] },
    ];
  }

  function openForm(row) {
    UI.formModal({
      title: row ? "Editar venta" : "Registrar venta",
      schema: saleSchema(),
      values: row || { branchId: ctx.isAll() ? store.all("branches")[0].id : ctx.branchId(), category: "acero", items: 1, status: "pagado" },
      submitText: row ? "Guardar" : "Registrar venta",
      wide: true,
      onSubmit: (d) => {
        const seller = (M.state.user || {}).id;
        if (row) { store.update(COL, row.id, d); UI.toast("Venta actualizada", "ok"); }
        else { store.create(COL, { ...d, date: new Date().toISOString(), sellerId: seller }); UI.toast("Venta registrada", "ok", U.money(d.total)); }
      },
    });
  }

  function weeklySeries(sales) {
    const weeks = [0, 0, 0, 0, 0, 0]; // 6 semanas
    sales.forEach((s) => { const w = Math.floor((Date.now() - new Date(s.date)) / (7 * 864e5)); if (w >= 0 && w < 6) weeks[5 - w] += s.total; });
    return weeks;
  }

  function render(view) {
    const role = ctx.role();
    const canFinance = ctx.can("finance");
    let sales = ctx.scope(store.all(COL));
    // Vendedor solo ve sus ventas
    if (role === "vendedor" && M.state.user) sales = sales.filter((s) => s.sellerId === M.state.user.id);

    const paid = U.sum(sales.filter((s) => s.status === "pagado"), "total");
    const pending = U.sum(sales.filter((s) => s.status === "pendiente"), "total");
    const avg = sales.length ? U.sum(sales, "total") / sales.length : 0;

    const roleLabel = { vendedor: "Vista Vendedor", gerente: "Vista Gerente", direccion: "Vista Dirección", admin: "Vista Administrador" }[role];
    const actions = U.el(`<div class="flex gap-2">${UI.badge(roleLabel, "info")} <button class="btn btn-primary" data-add>${icon("plus")} Registrar venta</button></div>`);
    actions.querySelector("[data-add]").addEventListener("click", () => openForm(null));
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M6", title: "Analítica y Ventas", desc: "Dashboard por rol con KPIs en tiempo real por sucursal y producto. Cada nivel ve la información según sus permisos.", actions }));

    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Ventas cobradas", value: U.moneyCompact(paid), icon: "money", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: canFinance ? "Por cobrar" : "Pendientes", value: canFinance ? U.moneyCompact(pending) : sales.filter((s) => s.status === "pendiente").length, icon: "cart", accent: "var(--rojo-oxido-2)" }),
      UI.statCard({ label: "Operaciones", value: sales.length, icon: "analytics", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Ticket promedio", value: U.moneyCompact(avg), icon: "target", accent: "var(--beige-arena)" }),
    ].join("");
    view.appendChild(kpis);

    /* Tendencia semanal */
    const trend = U.el(`<div class="card" style="margin-bottom:var(--sp-4)"><div class="card-head"><div><h3>Tendencia de ventas</h3><div class="sub">Últimas 6 semanas</div></div><div class="chart-legend"><span><i style="background:var(--aqua-oscuro)"></i>Ventas</span></div></div><div class="card-pad"></div></div>`);
    const w = weeklySeries(sales); const max = Math.max(1, ...w);
    const bars = U.el(`<div class="bars"></div>`);
    w.forEach((val, i) => bars.appendChild(U.el(`<div class="bar-col"><div style="font-size:var(--fs-xs);color:var(--text-dim);font-weight:600">${U.moneyCompact(val)}</div><div class="bar" style="height:${(val / max) * 100}%"></div><div class="bar-lbl">S${i + 1}</div></div>`)));
    trend.querySelector(".card-pad").appendChild(bars);
    view.appendChild(trend);

    /* Top clientes + por sucursal */
    const dual = U.el(`<div class="grid grid-2" style="margin-bottom:var(--sp-4)"></div>`);
    // top clientes
    const byClient = {}; sales.forEach((s) => byClient[s.clientId] = (byClient[s.clientId] || 0) + s.total);
    const topC = Object.entries(byClient).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const cc = U.el(`<div class="card"><div class="card-head"><h3>Top clientes</h3></div><div class="card-pad"></div></div>`);
    const maxC = Math.max(1, ...topC.map((x) => x[1]));
    topC.forEach(([id, val]) => cc.querySelector(".card-pad").appendChild(U.el(`<div style="padding:8px 0"><div class="flex justify-between" style="font-size:var(--fs-sm);margin-bottom:5px"><span>${U.escape(ctx.clientName(id))}</span><b>${U.money(val)}</b></div>${UI.meter((val / maxC) * 100)}</div>`)));
    if (!topC.length) cc.querySelector(".card-pad").innerHTML = UI.empty("Sin datos", "Aún no hay ventas registradas.");
    dual.appendChild(cc);
    // por sucursal
    const byBranch = {}; sales.forEach((s) => byBranch[s.branchId] = (byBranch[s.branchId] || 0) + s.total);
    const bb = U.el(`<div class="card"><div class="card-head"><h3>Ventas por sucursal</h3></div><div class="card-pad"></div></div>`);
    const maxB = Math.max(1, ...Object.values(byBranch));
    Object.entries(byBranch).sort((a, b) => b[1] - a[1]).forEach(([id, val]) => bb.querySelector(".card-pad").appendChild(U.el(`<div style="padding:8px 0"><div class="flex justify-between" style="font-size:var(--fs-sm);margin-bottom:5px"><span>${U.escape(ctx.branchName(id))}</span><b>${U.money(val)}</b></div>${UI.meter((val / maxB) * 100, "")}</div>`)));
    if (!Object.keys(byBranch).length) bb.querySelector(".card-pad").innerHTML = UI.empty("Sin datos", "");
    dual.appendChild(bb);
    view.appendChild(dual);

    /* Tabla de ventas */
    const cols = [
      { key: "date", label: "Fecha", render: (r) => U.date(r.date) },
      { key: "clientId", label: "Cliente", render: (r) => `<span class="cell-main">${U.escape(ctx.clientName(r.clientId))}</span>` },
      { key: "category", label: "Categoría", render: (r) => UI.badge(ctx.catLabel(r.category), "neutral") },
      { key: "branchId", label: "Sucursal", render: (r) => U.escape(ctx.branchName(r.branchId)) },
      { key: "total", label: "Total", align: "right", render: (r) => `<span class="cell-main">${U.money(r.total)}</span>` },
      { key: "status", label: "Estado", render: (r) => UI.badge(r.status, r.status === "pagado" ? "ok" : "warn") },
    ];
    const table = UI.crudTable({
      title: "Seguimiento de ventas", subtitle: role === "vendedor" ? "Tus operaciones" : "Operaciones del periodo", icon: "analytics",
      collection: COL, rows: sales.slice().sort((a, b) => new Date(b.date) - new Date(a.date)),
      searchKeys: ["status", "category"],
      filters: [{ label: "Estatus", key: "status", options: ["pagado", "pendiente"] }, { label: "Categoría", key: "category", options: ctx.CATEGORIES }],
      columns: cols,
      addLabel: "Registrar venta", onAdd: () => openForm(null),
      onEdit: ctx.can("edit") ? openForm : null,
      onDelete: ctx.can("delete") ? async (r) => { if (await UI.confirm({ title: "Eliminar venta", message: "¿Eliminar este registro de venta?", danger: true, confirmText: "Eliminar" })) { store.remove(COL, r.id); UI.toast("Venta eliminada", "info"); } } : null,
    });
    view.appendChild(table);
    store.onView(COL, () => router.resolve());
  }

  router.register("analitica", { title: "Analítica & Ventas", icon: "analytics", render });
})(window.MOTRAE);
