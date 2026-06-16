/* =====================================================================
   MOTRAE · M2 · Catálogo de Materiales
   Imagen, specs técnicas, SKU, precio, unidad, proveedor, alertas de stock.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "materials";
  const EMOJIS = ["🪨", "🔩", "⬡", "🔲", "📐", "▦", "〰", "◎", "◯", "▮", "⚙", "♻"];

  const schema = () => [
    { name: "name", label: "Nombre del material", required: true, col2: true, placeholder: "Varilla corrugada 1/2\"" },
    { name: "sku", label: "SKU", required: true, placeholder: "MTR-AC-0001" },
    { name: "category", label: "Categoría", type: "select", options: ctx.CATEGORIES },
    { name: "description", label: "Descripción", type: "textarea", col2: true, placeholder: "Descripción comercial del producto…" },
    { name: "specs", label: "Especificaciones técnicas", col2: true, placeholder: "Grado 42 · ASTM A615 · Ø 12.7 mm" },
    { name: "price", label: "Precio (MXN)", type: "currency", required: true, min: 0, step: "0.01" },
    { name: "unit", label: "Unidad de medida", type: "select", options: ["pieza", "tramo", "tramo", "hoja", "placa", "par", "metro", "kg", "ton", "caja-100", "caja-200", "caja-500"] },
    { name: "supplier", label: "Proveedor", placeholder: "Aceros Monterrey SA" },
    { name: "image", label: "Ícono / imagen", type: "select", options: EMOJIS },
    { name: "stock", label: "Stock actual", type: "number", min: 0 },
    { name: "minStock", label: "Stock mínimo (alerta)", type: "number", min: 0 },
    { name: "branchId", label: "Bodega / sucursal", type: "select", options: ctx.branchOptions() },
  ];

  function openForm(row) {
    UI.formModal({
      title: row ? "Editar material" : "Agregar material",
      subtitle: row ? row.sku : "Da de alta acero, tornillería, perfiles, lámina, tubería o herrajes",
      schema: schema(),
      values: row || { category: "acero", unit: "pieza", image: "🪨", stock: 0, minStock: 10, branchId: ctx.isAll() ? store.all("branches")[0].id : ctx.branchId() },
      submitText: row ? "Guardar cambios" : "Crear material",
      wide: true,
      onSubmit: (data) => {
        if (row) { store.update(COL, row.id, data); UI.toast("Material actualizado", "ok", row.name); }
        else { const c = store.create(COL, data); UI.toast("Material agregado al catálogo", "ok", c.name); }
      },
    });
  }

  async function del(row) {
    if (await UI.confirm({ title: "Eliminar material", message: `¿Quitar "${row.name}" del catálogo?`, danger: true, confirmText: "Eliminar" })) {
      store.remove(COL, row.id); UI.toast("Material eliminado", "info", row.name);
    }
  }

  function detail(row) {
    const low = row.stock <= row.minStock;
    const body = U.el(`
      <div>
        <div class="flex gap-4" style="margin-bottom:var(--sp-5)">
          <div class="thumb" style="width:90px;height:90px;font-size:40px">${row.image || "📦"}</div>
          <div class="grow">
            <h3 style="margin-bottom:6px">${U.escape(row.name)}</h3>
            <div class="flex gap-2" style="flex-wrap:wrap">${UI.badge(ctx.catLabel(row.category), "info")}<span class="tag">${U.escape(row.sku)}</span>${low ? UI.badge("Bajo stock", "bad") : UI.badge("Disponible", "ok")}</div>
            <p class="dim" style="margin-top:10px">${U.escape(row.description || "")}</p>
          </div>
        </div>
        <div class="grid grid-2">
          <div class="card card-pad"><div class="uppercase muted" style="margin-bottom:10px">Comercial</div>
            <dl class="dl"><dt>Precio</dt><dd class="cell-main">${U.moneyC(row.price)} / ${U.escape(row.unit)}</dd><dt>Proveedor</dt><dd>${U.escape(row.supplier || "—")}</dd><dt>Bodega</dt><dd>${U.escape(ctx.branchName(row.branchId))}</dd></dl>
          </div>
          <div class="card card-pad"><div class="uppercase muted" style="margin-bottom:10px">Técnico e inventario</div>
            <dl class="dl"><dt>Especificación</dt><dd>${U.escape(row.specs || "—")}</dd><dt>Stock</dt><dd class="${low ? "" : ""}" style="color:${low ? "var(--rojo-oxido-2)" : "var(--verde-zintro)"}">${row.stock} ${U.escape(row.unit)} (mín. ${row.minStock})</dd></dl>
            <div style="margin-top:12px">${UI.meter(U.clamp((row.stock / Math.max(row.minStock * 2, 1)) * 100, 4, 100), low ? "bad" : "")}</div>
          </div>
        </div>
      </div>`);
    const foot = U.el(`<div class="flex gap-2"><button class="btn btn-ghost" data-edit>${icon("edit")} Editar</button><button class="btn btn-primary" data-close>Cerrar</button></div>`);
    const m = UI.modal({ title: "Detalle de material", subtitle: row.sku, body, footer: foot, wide: true });
    foot.querySelector("[data-edit]").addEventListener("click", () => { m.close(); openForm(row); });
    foot.querySelector("[data-close]").addEventListener("click", m.close);
  }

  function render(view) {
    const rows = ctx.scope(store.all(COL));
    const low = rows.filter((r) => r.stock <= r.minStock);
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M2", title: "Catálogo de Materiales", desc: "Catálogo digital unificado con imagen, especificaciones técnicas, SKU, precio, unidad, proveedor y alertas automáticas de bajo stock." }));

    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "SKUs en catálogo", value: rows.length, icon: "catalog", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Valor de inventario", value: U.moneyCompact(rows.reduce((a, m) => a + m.price * m.stock, 0)), icon: "money", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: "Bajo stock", value: low.length, icon: "bell", accent: "var(--rojo-oxido-2)" }),
      UI.statCard({ label: "Proveedores", value: new Set(rows.map((r) => r.supplier)).size, icon: "truck", accent: "var(--beige-arena)" }),
    ].join("");
    view.appendChild(kpis);

    const table = UI.crudTable({
      title: "Materiales", subtitle: "Disponibilidad y precios en tiempo real", icon: "catalog",
      collection: COL, rows,
      searchKeys: ["name", "sku", "supplier", "specs"],
      filters: [
        { label: "Categoría", key: "category", options: ctx.CATEGORIES },
        { label: "Sucursal", key: "branchId", options: ctx.branchOptions() },
      ],
      columns: [
        { key: "name", label: "Material", render: (r) => `<div class="flex items-center gap-3"><span class="thumb">${r.image || "📦"}</span><div><div class="cell-main">${U.escape(r.name)}</div><div class="cell-sub mono">${U.escape(r.sku)}</div></div></div>` },
        { key: "category", label: "Categoría", render: (r) => UI.badge(ctx.catLabel(r.category), "info") },
        { key: "specs", label: "Especificación", render: (r) => `<span class="cell-sub">${U.escape(r.specs || "—")}</span>` },
        { key: "price", label: "Precio", align: "right", render: (r) => `<span class="cell-main">${U.money(r.price)}</span><div class="cell-sub">/ ${U.escape(r.unit)}</div>` },
        { key: "stock", label: "Stock", align: "right", render: (r) => { const low = r.stock <= r.minStock; return `<span class="cell-main" style="color:${low ? "var(--rojo-oxido-2)" : "var(--text)"}">${r.stock}</span> ${low ? UI.badge("bajo", "bad") : ""}<div class="cell-sub">mín. ${r.minStock}</div>`; } },
      ],
      addLabel: "Agregar material",
      onAdd: () => openForm(null),
      onEdit: openForm,
      onDelete: del,
      rowClick: detail,
    });
    view.appendChild(table);
    store.onView(COL, () => table.refresh(ctx.scope(store.all(COL))));
  }

  router.register("catalogo", { title: "Catálogo", icon: "catalog", render });
})(window.MOTRAE);
