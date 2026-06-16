/* =====================================================================
   MOTRAE · M1 · Gestión de Clientes
   Ficha completa, historial de compras, datos de facturación y envío.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "clients";

  const schema = () => [
    { name: "name", label: "Razón social / Nombre", required: true, col2: true, placeholder: "Construcciones del Norte SA" },
    { name: "rfc", label: "RFC", required: true, placeholder: "XAXX010101000", hint: "Para facturación" },
    { name: "type", label: "Tipo de cliente", type: "select", options: ["Mayorista", "Minorista", "Gobierno", "Distribuidor"] },
    { name: "contact", label: "Contacto", placeholder: "Ing. Alberto Ruiz" },
    { name: "phone", label: "Teléfono", type: "tel", placeholder: "81 8123 4567" },
    { name: "email", label: "Correo", type: "email", col2: true, placeholder: "compras@empresa.mx" },
    { name: "street", label: "Calle y número (envío)", col2: true, placeholder: "Av. Constitución 980" },
    { name: "city", label: "Ciudad / Estado", placeholder: "Monterrey, NL" },
    { name: "zip", label: "C.P.", placeholder: "64000" },
    { name: "branchId", label: "Sucursal asignada", type: "select", options: ctx.branchOptions() },
  ];

  function openForm(row) {
    UI.formModal({
      title: row ? "Editar cliente" : "Agregar cliente",
      subtitle: row ? row.name : "Registra una nueva cuenta con datos de facturación y envío",
      schema: schema(),
      values: row || { branchId: ctx.isAll() ? store.all("branches")[0].id : ctx.branchId(), type: "Mayorista" },
      submitText: row ? "Guardar cambios" : "Crear cliente",
      wide: true,
      onSubmit: (data) => {
        if (row) { store.update(COL, row.id, data); UI.toast("Cliente actualizado", "ok", row.name); }
        else { const c = store.create(COL, { ...data, totalSpent: 0, orders: 0, x: 50, y: 50 }); UI.toast("Cliente creado", "ok", c.name); }
      },
    });
  }

  async function del(row) {
    if (await UI.confirm({ title: "Eliminar cliente", message: `¿Eliminar a "${row.name}"? Esta acción no se puede deshacer.`, danger: true, confirmText: "Eliminar" })) {
      store.remove(COL, row.id); UI.toast("Cliente eliminado", "info", row.name);
    }
  }

  function detail(row) {
    const hist = store.where("sales", (s) => s.clientId === row.id).sort((a, b) => new Date(b.date) - new Date(a.date));
    const body = U.el(`<div></div>`);
    body.appendChild(U.el(`
      <div class="profile-head">
        <div class="avatar lg">${U.initials(row.name)}</div>
        <div><h3>${U.escape(row.name)}</h3><div class="dim">${UI.badge(row.type || "Cliente", "sand")} · ${U.escape(ctx.branchName(row.branchId))}</div></div>
      </div>`));
    body.appendChild(U.el(`
      <div class="grid grid-2" style="margin-bottom:var(--sp-5)">
        <div class="card card-pad"><div class="uppercase muted" style="margin-bottom:10px">Datos fiscales y contacto</div>
          <dl class="dl"><dt>RFC</dt><dd class="mono">${U.escape(row.rfc || "—")}</dd><dt>Contacto</dt><dd>${U.escape(row.contact || "—")}</dd><dt>Teléfono</dt><dd>${U.escape(row.phone || "—")}</dd><dt>Correo</dt><dd>${U.escape(row.email || "—")}</dd></dl>
        </div>
        <div class="card card-pad"><div class="uppercase muted" style="margin-bottom:10px">Dirección de envío</div>
          <dl class="dl"><dt>Calle</dt><dd>${U.escape(row.street || "—")}</dd><dt>Ciudad</dt><dd>${U.escape(row.city || "—")}</dd><dt>C.P.</dt><dd>${U.escape(row.zip || "—")}</dd></dl>
        </div>
      </div>`));
    body.appendChild(U.el(`
      <div class="kpi-strip card card-pad" style="margin-bottom:var(--sp-4)">
        <div class="kpi-mini"><span class="v">${U.money(row.totalSpent || 0)}</span><span class="l">Dinero movido</span></div>
        <div class="kpi-mini"><span class="v">${row.orders || hist.length}</span><span class="l">Pedidos</span></div>
        <div class="kpi-mini"><span class="v">${U.money(hist.length ? U.sum(hist, "total") / hist.length : 0)}</span><span class="l">Ticket promedio</span></div>
      </div>`));
    const histCard = U.el(`<div class="card"><div class="card-head"><h3>Historial de compras</h3><span class="badge neutral">${hist.length} operaciones</span></div><div class="table-wrap"></div></div>`);
    if (hist.length) {
      const t = U.el(`<table class="data"><thead><tr><th>Fecha</th><th>Categoría</th><th>Piezas</th><th class="right">Total</th><th>Estado</th></tr></thead><tbody></tbody></table>`);
      hist.slice(0, 10).forEach((s) => t.querySelector("tbody").appendChild(U.el(`<tr><td>${U.date(s.date)}</td><td>${ctx.catLabel(s.category)}</td><td>${s.items}</td><td class="right cell-main">${U.money(s.total)}</td><td>${UI.badge(s.status, s.status === "pagado" ? "ok" : "warn")}</td></tr>`)));
      histCard.querySelector(".table-wrap").appendChild(t);
    } else histCard.querySelector(".table-wrap").innerHTML = UI.empty("Sin compras", "Este cliente aún no registra pedidos.");
    body.appendChild(histCard);

    const foot = U.el(`<div class="flex gap-2"><button class="btn btn-ghost" data-edit>${icon("edit")} Editar ficha</button><button class="btn btn-primary" data-close>Cerrar</button></div>`);
    const m = UI.modal({ title: "Ficha de cliente", subtitle: "Vista 360°", body, footer: foot, wide: true });
    foot.querySelector("[data-edit]").addEventListener("click", () => { m.close(); openForm(row); });
    foot.querySelector("[data-close]").addEventListener("click", m.close);
  }

  function render(view) {
    const rows = ctx.scope(store.all(COL));
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M1", title: "Gestión de Clientes", desc: "Ficha completa con datos fiscales, dirección de envío, historial de compras y dinero movido por cada cuenta." }));

    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Clientes activos", value: rows.length, icon: "clients", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Dinero movido", value: U.moneyCompact(U.sum(rows, "totalSpent")), icon: "money", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: "Mayoristas", value: rows.filter((r) => r.type === "Mayorista").length, icon: "building", accent: "var(--beige-arena)" }),
      UI.statCard({ label: "Pedidos totales", value: U.sum(rows, "orders"), icon: "cart", accent: "var(--rojo-oxido-2)" }),
    ].join("");
    view.appendChild(kpis);

    const table = UI.crudTable({
      title: "Directorio de clientes", subtitle: "Clic en una fila para ver la ficha completa", icon: "clients",
      collection: COL, rows,
      searchKeys: ["name", "rfc", "city", "contact", "email"],
      filters: [
        { label: "Tipo", key: "type", options: ["Mayorista", "Minorista", "Gobierno", "Distribuidor"] },
        { label: "Sucursal", key: "branchId", options: ctx.branchOptions() },
      ],
      columns: [
        { key: "name", label: "Cliente", render: (r) => `<div class="flex items-center gap-3"><span class="avatar" style="width:34px;height:34px">${U.initials(r.name)}</span><div><div class="cell-main">${U.escape(r.name)}</div><div class="cell-sub">${U.escape(r.contact || "—")}</div></div></div>` },
        { key: "rfc", label: "RFC", render: (r) => `<span class="mono cell-sub">${U.escape(r.rfc || "—")}</span>` },
        { key: "type", label: "Tipo", render: (r) => UI.badge(r.type || "—", r.type === "Mayorista" ? "sand" : "neutral") },
        { key: "city", label: "Ciudad", render: (r) => U.escape(r.city || "—") },
        { key: "totalSpent", label: "Dinero movido", align: "right", render: (r) => `<span class="cell-main">${U.money(r.totalSpent || 0)}</span>` },
      ],
      addLabel: "Agregar cliente",
      onAdd: () => openForm(null),
      onEdit: (r) => openForm(r),
      onDelete: del,
      rowClick: detail,
    });
    view.appendChild(table);
    store.onView(COL, () => table.refresh(ctx.scope(store.all(COL))));
  }

  router.register("clientes", { title: "Clientes", icon: "clients", render });
})(window.MOTRAE);
