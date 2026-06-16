/* =====================================================================
   MOTRAE · M8 · Inventario y Stock Virtual
   Recepción de proveedor, sincronización bodega→sucursal, avisos de mínimo.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;

  function logMove(data) { store.create("movements", { date: new Date().toISOString(), ...data }); }

  function receive() {
    const mats = ctx.scope(store.all("materials"));
    if (!mats.length) return UI.toast("No hay materiales para recibir", "warn");
    UI.formModal({
      title: "Recepción de proveedor",
      subtitle: "Suma stock al llegar el material a bodega",
      schema: [
        { name: "materialId", label: "Material", type: "select", col2: true, options: mats.map((m) => ({ value: m.id, label: `${m.name} · ${m.sku}` })) },
        { name: "qty", label: "Cantidad recibida", type: "number", required: true, min: 1 },
        { name: "ref", label: "Referencia / remisión", placeholder: "REM-00123" },
      ],
      submitText: "Registrar entrada",
      onSubmit: (d) => {
        const mt = store.find("materials", d.materialId);
        if (!mt || !d.qty) return false;
        store.update("materials", mt.id, { stock: mt.stock + Number(d.qty) });
        logMove({ type: "Entrada proveedor", materialId: mt.id, materialName: mt.name, branchId: mt.branchId, qty: Number(d.qty), ref: d.ref || "—", by: (M.state.user || {}).name });
        UI.toast(`+${d.qty} ${mt.unit} de ${mt.name}`, "ok", "Recepción registrada");
      },
    });
  }

  function transfer() {
    const mats = store.all("materials");
    if (!mats.length) return UI.toast("Sin materiales", "warn");
    UI.formModal({
      title: "Transferencia bodega → sucursal",
      subtitle: "Sincroniza inventario entre ubicaciones en tiempo real",
      schema: [
        { name: "materialId", label: "Material", type: "select", col2: true, options: mats.map((m) => ({ value: m.id, label: `${m.name} · ${ctx.branchName(m.branchId)} (stock ${m.stock})` })) },
        { name: "toBranch", label: "Sucursal destino", type: "select", options: ctx.branchOptions() },
        { name: "qty", label: "Cantidad", type: "number", required: true, min: 1 },
      ],
      submitText: "Transferir",
      onSubmit: (d) => {
        const mt = store.find("materials", d.materialId);
        const qty = Number(d.qty);
        if (!mt || !qty) return false;
        if (qty > mt.stock) { UI.toast("Stock insuficiente en origen", "bad"); return false; }
        store.update("materials", mt.id, { stock: mt.stock - qty });
        const twin = store.all("materials").find((x) => x.sku === mt.sku && x.branchId === d.toBranch);
        if (twin) store.update("materials", twin.id, { stock: twin.stock + qty });
        else store.create("materials", { ...mt, id: undefined, branchId: d.toBranch, stock: qty });
        logMove({ type: "Transferencia", materialId: mt.id, materialName: mt.name, branchId: d.toBranch, qty, ref: `desde ${ctx.branchName(mt.branchId)}`, by: (M.state.user || {}).name });
        UI.toast(`${qty} ${mt.unit} → ${ctx.branchName(d.toBranch)}`, "ok", "Transferencia aplicada");
      },
    });
  }

  function render(view) {
    const mats = ctx.scope(store.all("materials"));
    const moves = ctx.scope(store.all("movements")).sort((a, b) => new Date(b.date) - new Date(a.date));
    const low = mats.filter((m) => m.stock <= m.minStock);

    const actions = U.el(`<div class="flex gap-2">
      <button class="btn btn-tech" data-rx>${icon("download")} Recepción proveedor</button>
      <button class="btn btn-primary" data-tx>${icon("layers")} Transferir</button>
    </div>`);
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M8", title: "Inventario y Stock Virtual", desc: "Actualiza stock al llegar el proveedor a bodega, sincroniza bodega → sucursal en tiempo real y dispara avisos automáticos cuando una sucursal baja del mínimo.", actions }));
    actions.querySelector("[data-rx]").addEventListener("click", receive);
    actions.querySelector("[data-tx]").addEventListener("click", transfer);

    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Unidades en stock", value: U.compact(U.sum(mats, "stock")), icon: "inventory", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Valor inventario", value: U.moneyCompact(mats.reduce((a, m) => a + m.price * m.stock, 0)), icon: "money", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: "Bajo mínimo", value: low.length, icon: "bell", accent: "var(--rojo-oxido-2)" }),
      UI.statCard({ label: "Movimientos", value: moves.length, icon: "layers", accent: "var(--beige-arena)" }),
    ].join("");
    view.appendChild(kpis);

    /* Alertas */
    if (low.length) {
      const alert = U.el(`<div class="card" style="border-color:rgba(181,71,31,0.4);margin-bottom:var(--sp-4)"><div class="card-head"><div class="flex items-center gap-3"><span class="stat-ico" style="width:34px;height:34px;margin:0;color:var(--rojo-oxido-2)">${icon("bell")}</span><div><h3>Avisos de reabastecimiento</h3><div class="sub">Sucursales por debajo del mínimo</div></div></div></div><div style="padding:var(--sp-2) 0"></div></div>`);
      const list = alert.querySelector("div:last-child");
      low.forEach((m) => list.appendChild(U.el(`<div style="display:flex;align-items:center;gap:12px;padding:10px var(--sp-5);border-bottom:1px solid var(--border-soft)"><span class="thumb">${m.image}</span><div class="grow"><div class="cell-main">${U.escape(m.name)}</div><div class="cell-sub">${ctx.branchName(m.branchId)}</div></div><div class="right"><b style="color:var(--rojo-oxido-2)">${m.stock}</b> <span class="cell-sub">/ ${m.minStock} ${m.unit}</span></div></div>`)));
      view.appendChild(alert);
    }

    /* Tabla stock */
    const stockCard = U.el(`<div class="card" style="margin-bottom:var(--sp-4)"><div class="card-head"><div class="flex items-center gap-3"><span class="stat-ico" style="width:34px;height:34px;margin:0">${icon("inventory")}</span><div><h3>Stock por material</h3><div class="sub">Sincronización en tiempo real</div></div></div></div><div class="table-wrap"></div></div>`);
    const t = U.el(`<table class="data"><thead><tr><th>Material</th><th>Sucursal</th><th class="right">Stock</th><th>Nivel</th></tr></thead><tbody></tbody></table>`);
    mats.slice().sort((a, b) => (a.stock / a.minStock) - (b.stock / b.minStock)).forEach((m) => {
      const ratio = U.clamp((m.stock / Math.max(m.minStock * 2, 1)) * 100, 4, 100);
      const low = m.stock <= m.minStock;
      t.querySelector("tbody").appendChild(U.el(`<tr>
        <td><div class="flex items-center gap-3"><span class="thumb">${m.image}</span><div><div class="cell-main">${U.escape(m.name)}</div><div class="cell-sub mono">${U.escape(m.sku)}</div></div></div></td>
        <td>${U.escape(ctx.branchName(m.branchId))}</td>
        <td class="right"><span class="cell-main" style="color:${low ? "var(--rojo-oxido-2)" : "var(--text)"}">${m.stock}</span> <span class="cell-sub">${m.unit}</span></td>
        <td style="min-width:160px">${UI.meter(ratio, low ? "bad" : ratio < 50 ? "warn" : "")}</td>
      </tr>`));
    });
    stockCard.querySelector(".table-wrap").appendChild(t);
    view.appendChild(stockCard);

    /* Ledger de movimientos */
    const ledger = U.el(`<div class="card"><div class="card-head"><h3>Bitácora de movimientos</h3><span class="badge neutral">${moves.length}</span></div><div class="table-wrap"></div></div>`);
    if (moves.length) {
      const mt = U.el(`<table class="data"><thead><tr><th>Fecha</th><th>Tipo</th><th>Material</th><th>Destino</th><th class="right">Cantidad</th><th>Ref.</th></tr></thead><tbody></tbody></table>`);
      moves.slice(0, 20).forEach((mv) => mt.querySelector("tbody").appendChild(U.el(`<tr><td>${U.dateTime(mv.date)}</td><td>${UI.badge(mv.type, mv.type === "Entrada proveedor" ? "ok" : "info")}</td><td class="cell-main">${U.escape(mv.materialName)}</td><td>${U.escape(ctx.branchName(mv.branchId))}</td><td class="right cell-main">+${mv.qty}</td><td class="cell-sub">${U.escape(mv.ref || "—")}</td></tr>`)));
      ledger.querySelector(".table-wrap").appendChild(mt);
    } else ledger.querySelector(".table-wrap").innerHTML = UI.empty("Sin movimientos", "Registra una recepción o transferencia para iniciar la bitácora.", "layers");
    view.appendChild(ledger);

    store.onView("materials", () => router.resolve());
    store.onView("movements", () => router.resolve());
  }

  router.register("inventario", { title: "Inventario", icon: "inventory", render });
})(window.MOTRAE);
