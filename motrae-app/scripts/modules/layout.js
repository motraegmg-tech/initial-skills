/* =====================================================================
   MOTRAE · M3 · Layout de Sucursales y Bodegas
   Mapa visual de distribución, racks/zonas por material, flujos Lean.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "branches";

  const ZONES = ["acero", "tornilleria", "perfiles", "lamina", "tuberia", "herrajes", "residuos"];

  function branchSchema() {
    return [
      { name: "name", label: "Nombre de la sucursal", required: true, col2: true },
      { name: "type", label: "Tipo", type: "select", options: ["Matriz + Bodega", "Sucursal + Bodega", "Sucursal", "Bodega"] },
      { name: "city", label: "Ciudad / Estado" },
      { name: "address", label: "Dirección", col2: true },
      { name: "manager", label: "Gerente responsable" },
      { name: "ratePerKm", label: "Tarifa de envío ($/km)", type: "number", min: 0 },
    ];
  }

  function openBranchForm(row) {
    UI.formModal({
      title: row ? "Editar sucursal" : "Agregar sucursal / bodega",
      subtitle: row ? row.name : "Prepara la operación para escalar a múltiples sucursales",
      schema: branchSchema(),
      values: row || { type: "Sucursal", ratePerKm: 20 },
      submitText: row ? "Guardar" : "Crear sucursal",
      wide: true,
      onSubmit: (d) => {
        if (row) { store.update(COL, row.id, d); UI.toast("Sucursal actualizada", "ok", row.name); }
        else { const b = store.create(COL, { ...d, x: 40 + Math.random() * 40, y: 30 + Math.random() * 50 }); UI.toast("Sucursal creada", "ok", b.name); }
      },
    });
  }

  function buildLayout(branch) {
    const mats = store.where("materials", (m) => m.branchId === branch.id);
    const byZone = {};
    ZONES.forEach((z) => (byZone[z] = []));
    mats.forEach((m) => { (byZone[m.category] = byZone[m.category] || []).push(m); });

    const canvas = U.el(`<div class="layout-canvas"></div>`);
    canvas.appendChild(U.el(`<div class="dock" style="left:1.5%;top:18%;width:8%;height:64%">Recepción</div>`));
    canvas.appendChild(U.el(`<div class="dock" style="right:1.5%;top:18%;width:8%;height:64%">Despacho</div>`));
    canvas.appendChild(U.el(`<div class="flow-line" style="left:11%;right:11%;top:50%"></div>`));

    const cols = 4, rowH = 110, colW = 19;
    let idx = 0;
    ZONES.forEach((zone) => {
      const items = byZone[zone] || [];
      const stock = U.sum(items, "stock");
      const min = U.sum(items, "minStock") || 1;
      const fill = U.clamp((stock / Math.max(min * 2, 1)) * 100, 8, 100);
      const r = Math.floor(idx / cols), c = idx % cols;
      const left = 13 + c * colW, top = 6 + r * 44;
      const rack = U.el(`
        <div class="rack zone-${zone}" style="left:${left}%;top:${top}%;width:${colW - 2}%;height:38%">
          <div class="r-name">${ctx.catLabel(zone)}</div>
          <div class="r-cat">${items.length} SKU · ${U.compact(stock)} u</div>
          <div class="r-fill" style="width:${fill}%"></div>
        </div>`);
      rack.addEventListener("click", () => zoneDetail(zone, items));
      canvas.appendChild(rack);
      idx++;
    });
    return canvas;
  }

  function zoneDetail(zone, items) {
    const body = U.el(`<div></div>`);
    if (!items.length) body.innerHTML = UI.empty("Zona vacía", "Aún no hay materiales asignados a esta zona en la sucursal.");
    else {
      const t = U.el(`<table class="data"><thead><tr><th>Material</th><th class="right">Stock</th></tr></thead><tbody></tbody></table>`);
      items.forEach((m) => t.querySelector("tbody").appendChild(U.el(`<tr><td><div class="flex items-center gap-3"><span class="thumb">${m.image}</span><div><div class="cell-main">${U.escape(m.name)}</div><div class="cell-sub mono">${m.sku}</div></div></div></td><td class="right cell-main">${m.stock} ${m.unit}</td></tr>`)));
      body.appendChild(t);
    }
    UI.modal({ title: `Zona · ${ctx.catLabel(zone)}`, subtitle: "Materiales ubicados en este rack", body });
  }

  function render(view) {
    const branches = store.all(COL);
    const active = ctx.branch() || branches[0];
    const actions = U.el(`<button class="btn btn-primary" data-add>${icon("plus")} Agregar sucursal</button>`);
    actions.addEventListener("click", () => openBranchForm(null));
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M3", title: "Layout de Sucursales y Bodegas", desc: "Mapa visual de distribución del espacio, ubicación de racks y zonas por material, y optimización de flujos internos estilo Lean.", actions }));

    /* Selector de sucursal a visualizar */
    const head = U.el(`<div class="flex items-center justify-between gap-3" style="margin-bottom:var(--sp-4);flex-wrap:wrap"></div>`);
    const seg = U.el(`<div class="segmented"></div>`);
    branches.forEach((b) => {
      const btn = U.el(`<button class="${b.id === active.id ? "active" : ""}">${U.escape(b.name)}</button>`);
      btn.addEventListener("click", () => paint(b));
      seg.appendChild(btn);
    });
    head.appendChild(seg);
    head.appendChild(U.el(`<span class="badge info">Optimización Lean activa</span>`));
    view.appendChild(head);

    const canvasCard = U.el(`<div class="card card-pad" style="margin-bottom:var(--sp-4)"></div>`);
    const legend = U.el(`<div class="flex gap-3" style="flex-wrap:wrap;margin-top:var(--sp-4);font-size:var(--fs-sm)"></div>`);
    ["acero", "tornilleria", "perfiles", "lamina", "tuberia", "herrajes", "residuos"].forEach((z) => {
      const c = { acero: "var(--gris)", tornilleria: "var(--beige-arena)", perfiles: "var(--aqua-oscuro)", lamina: "var(--plata)", tuberia: "var(--verde-zintro)", herrajes: "var(--rojo-oxido-2)", residuos: "var(--verde-oscuro)" }[z];
      legend.appendChild(U.el(`<span class="flex items-center gap-2"><i style="width:12px;height:12px;border-radius:3px;display:inline-block;background:${c}"></i>${ctx.catLabel(z)}</span>`));
    });
    view.appendChild(canvasCard);

    function paint(b) {
      U.qsa(".segmented button", seg).forEach((x) => x.classList.toggle("active", x.textContent === b.name));
      canvasCard.innerHTML = "";
      const title = U.el(`<div class="flex items-center justify-between" style="margin-bottom:var(--sp-3)"><div><h3>${U.escape(b.name)}</h3><div class="sub muted">${U.escape(b.address || b.city || "")}</div></div><div class="kpi-strip"><div class="kpi-mini"><span class="v">${store.where("materials", (m) => m.branchId === b.id).length}</span><span class="l">SKU</span></div><div class="kpi-mini"><span class="v">${U.compact(U.sum(store.where("materials", (m) => m.branchId === b.id), "stock"))}</span><span class="l">Unidades</span></div></div></div>`);
      canvasCard.appendChild(title);
      canvasCard.appendChild(buildLayout(b));
      canvasCard.appendChild(legend);
    }
    paint(active);

    /* Recomendaciones Lean */
    const lean = U.el(`<div class="card"><div class="card-head"><div class="flex items-center gap-3"><span class="stat-ico" style="width:34px;height:34px;margin:0;color:var(--verde-zintro)">${icon("target")}</span><div><h3>Optimización de flujos (Lean)</h3><div class="sub">Sugerencias para reducir traslados internos</div></div></div></div><div class="card-pad"></div></div>`);
    const tips = [
      "Ubicar tornillería y herrajes cerca del andén de despacho: son de alta rotación y bajo volumen.",
      "Acero y placa (alto peso) deben quedar en línea recta hacia recepción para minimizar maniobras de montacargas.",
      "Definir un carril central de flujo (FIFO) evitando cruces entre recepción y despacho.",
      "Zona de residuos junto a salida de servicio, conectada a WASTE 2 VALUE para retiro programado.",
    ];
    lean.querySelector(".card-pad").innerHTML = tips.map((t) => `<div style="display:flex;gap:12px;padding:8px 0"><span style="color:var(--verde-zintro);flex-shrink:0">${icon("check")}</span><span class="dim">${U.escape(t)}</span></div>`).join("");
    view.appendChild(lean);

    /* Tabla de sucursales editable */
    const table = UI.crudTable({
      title: "Sucursales y bodegas", subtitle: "Listo para escalar a múltiples ubicaciones", icon: "building",
      collection: COL, rows: store.all(COL), searchKeys: ["name", "city", "manager"],
      columns: [
        { key: "name", label: "Sucursal", render: (r) => `<div class="cell-main">${U.escape(r.name)}</div><div class="cell-sub">${U.escape(r.city || "—")}</div>` },
        { key: "type", label: "Tipo", render: (r) => UI.badge(r.type || "—", "neutral") },
        { key: "manager", label: "Gerente", render: (r) => U.escape(r.manager || "—") },
        { key: "ratePerKm", label: "Tarifa envío", align: "right", render: (r) => `${U.money(r.ratePerKm || 0)}<span class="cell-sub">/km</span>` },
      ],
      addLabel: "Agregar sucursal", onAdd: () => openBranchForm(null), onEdit: openBranchForm,
      onDelete: async (r) => { if (await UI.confirm({ title: "Eliminar sucursal", message: `¿Eliminar "${r.name}"?`, danger: true, confirmText: "Eliminar" })) { store.remove(COL, r.id); UI.toast("Sucursal eliminada", "info"); } },
    });
    view.appendChild(U.el(`<div style="margin-top:var(--sp-4)"></div>`));
    view.appendChild(table);
    store.onView(COL, () => router.resolve());
  }

  router.register("layout", { title: "Layout & Sucursales", icon: "layout", render });
})(window.MOTRAE);
