/* =====================================================================
   MOTRAE · M4 · Manejo de Residuos · WASTE 2 VALUE
   Registro por sucursal, trazabilidad y reportes de cumplimiento NOM.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "waste";
  const NORMS = ["NOM-161-SEMARNAT-2011", "NOM-052-SEMARNAT-2005", "NOM-054-SEMARNAT-1993", "NOM-083-SEMARNAT-2003"];

  const schema = () => [
    { name: "type", label: "Tipo de residuo", required: true, col2: true, placeholder: "Rebaba de acero al carbón" },
    { name: "category", label: "Clasificación", type: "select", options: ["Metálico ferroso", "Metálico no ferroso", "Peligroso (RP)", "Manejo especial"] },
    { name: "branchId", label: "Sucursal generadora", type: "select", options: ctx.branchOptions() },
    { name: "quantity", label: "Cantidad", type: "number", required: true, min: 0, step: "0.01" },
    { name: "unit", label: "Unidad", type: "select", options: ["ton", "kg", "m³", "tambo"] },
    { name: "status", label: "Estatus", type: "select", options: ["registrado", "procesado", "vendido"] },
    { name: "value", label: "Valor recuperado (MXN)", type: "currency", min: 0 },
    { name: "buyer", label: "Comprador / gestor", placeholder: "Recicladora autorizada" },
    { name: "norm", label: "Norma aplicable (NOM)", type: "select", col2: true, options: NORMS },
  ];

  function openForm(row) {
    UI.formModal({
      title: row ? "Editar registro de residuo" : "Registrar residuo",
      subtitle: "Trazabilidad hacia WASTE 2 VALUE",
      schema: schema(),
      values: row || { category: "Metálico ferroso", unit: "ton", status: "registrado", branchId: ctx.isAll() ? store.all("branches")[0].id : ctx.branchId(), date: new Date().toISOString(), norm: NORMS[0] },
      submitText: row ? "Guardar" : "Registrar",
      wide: true,
      onSubmit: (d) => {
        if (row) { store.update(COL, row.id, d); UI.toast("Registro actualizado", "ok"); }
        else { store.create(COL, { ...d, date: new Date().toISOString() }); UI.toast("Residuo registrado", "ok", d.type); }
      },
    });
  }

  function render(view) {
    const rows = ctx.scope(store.all(COL));
    const monetized = U.sum(rows.filter((r) => r.status === "vendido"), "value");
    const potential = U.sum(rows.filter((r) => r.status !== "vendido"), "value");
    const tons = U.round(U.sum(rows.filter((r) => r.unit === "ton"), "quantity"), 2);

    const actions = U.el(`<button class="btn btn-primary" data-add>${icon("plus")} Registrar residuo</button>`);
    actions.addEventListener("click", () => openForm(null));
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M4 · WASTE 2 VALUE", title: "Manejo de Residuos", desc: "Registra residuos generados por sucursal, da trazabilidad hacia WASTE 2 VALUE y genera reportes de cumplimiento normativo (NOM).", actions }));

    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Valor monetizado", value: U.moneyCompact(monetized), icon: "money", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: "Potencial por vender", value: U.moneyCompact(potential), icon: "recycle", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Toneladas gestionadas", value: tons + " t", icon: "box", accent: "var(--beige-arena)" }),
      UI.statCard({ label: "Cumplimiento NOM", value: "100%", icon: "shield", accent: "var(--verde-zintro)" }),
    ].join("");
    view.appendChild(kpis);

    /* Banner WASTE 2 VALUE */
    view.appendChild(U.el(`
      <div class="card card-pad" style="margin-bottom:var(--sp-4);background:linear-gradient(120deg, rgba(28,83,64,0.25), var(--surface));border-color:var(--verde-oscuro)">
        <div class="flex items-center gap-4" style="flex-wrap:wrap">
          <span class="stat-ico" style="width:48px;height:48px;color:var(--verde-zintro);background:var(--verde-soft);border-color:var(--verde-oscuro)">${icon("recycle")}</span>
          <div class="grow"><h3>WASTE 2 VALUE</h3><div class="dim">Cada residuo metálico se rastrea desde su generación hasta su venta o disposición, convirtiendo desperdicio en ingreso y asegurando cumplimiento ambiental.</div></div>
          <div class="kpi-strip"><div class="kpi-mini"><span class="v" style="color:var(--verde-zintro)">${U.pct(rows.length ? (rows.filter((r) => r.status === "vendido").length / rows.length) * 100 : 0)}</span><span class="l">Tasa de venta</span></div></div>
        </div>
      </div>`));

    const table = UI.crudTable({
      title: "Registro de residuos", subtitle: "Trazabilidad y cumplimiento", icon: "recycle",
      collection: COL, rows,
      searchKeys: ["type", "buyer", "norm"],
      filters: [
        { label: "Estatus", key: "status", options: ["registrado", "procesado", "vendido"] },
        { label: "Sucursal", key: "branchId", options: ctx.branchOptions() },
      ],
      columns: [
        { key: "type", label: "Residuo", render: (r) => `<div class="cell-main">${U.escape(r.type)}</div><div class="cell-sub">${U.escape(r.category)}</div>` },
        { key: "branchId", label: "Sucursal", render: (r) => U.escape(ctx.branchName(r.branchId)) },
        { key: "quantity", label: "Cantidad", align: "right", render: (r) => `<span class="cell-main">${r.quantity} ${r.unit}</span>` },
        { key: "status", label: "Estatus", render: (r) => UI.badge(r.status, r.status === "vendido" ? "ok" : r.status === "procesado" ? "info" : "warn") },
        { key: "value", label: "Valor", align: "right", render: (r) => `<span class="cell-main">${U.money(r.value || 0)}</span>` },
        { key: "norm", label: "NOM", render: (r) => `<span class="tag">${U.escape((r.norm || "—").replace("SEMARNAT-", ""))}</span>` },
      ],
      addLabel: "Registrar residuo", onAdd: () => openForm(null), onEdit: openForm,
      onDelete: async (r) => { if (await UI.confirm({ title: "Eliminar registro", message: `¿Eliminar el registro de "${r.type}"?`, danger: true, confirmText: "Eliminar" })) { store.remove(COL, r.id); UI.toast("Registro eliminado", "info"); } },
    });
    view.appendChild(table);
    store.onView(COL, () => table.refresh(ctx.scope(store.all(COL))));
  }

  router.register("residuos", { title: "Residuos", icon: "waste", render });
})(window.MOTRAE);
