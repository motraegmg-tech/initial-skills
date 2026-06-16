/* =====================================================================
   MOTRAE · M7 · Mapeo de Zonas y Envíos
   Geolocalización de clientes, cálculo automático de tarifa por distancia,
   optimización de rutas de reparto.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "shipments";

  function quote(branch, client) {
    const dist = U.distanceKm(branch, client);
    const rate = branch.ratePerKm || 20;
    const base = 350;
    return { dist, cost: Math.round(base + dist * rate) };
  }

  function buildMap(view) {
    const map = U.el(`<div class="geo-map"><div class="geo-grid"></div></div>`);
    const branches = store.all("branches");
    const clients = store.all("clients");
    // zonas de cobertura por sucursal
    branches.forEach((b, i) => {
      const color = ["var(--rojo-oxido-2)", "var(--aqua-glow)", "var(--verde-zintro)", "var(--beige-arena)"][i % 4];
      const r = 22 + i * 2;
      map.appendChild(U.el(`<div class="geo-zone" style="left:${b.x}%;top:${b.y}%;width:${r}%;height:${r}%;transform:translate(-50%,-50%);border-color:${color}"></div>`));
    });
    branches.forEach((b) => {
      const pin = U.el(`<div class="geo-pin branch" style="left:${b.x}%;top:${b.y}%"><div class="pin-dot"></div><div class="pin-lbl">${U.escape(b.name)}</div></div>`);
      pin.addEventListener("click", () => UI.toast(`${b.name} · tarifa ${U.money(b.ratePerKm)}/km`, "info", "Sucursal"));
      map.appendChild(pin);
    });
    clients.forEach((c) => {
      const pin = U.el(`<div class="geo-pin client" style="left:${c.x}%;top:${c.y}%"><div class="pin-dot"></div><div class="pin-lbl">${U.escape(c.name.split(" ").slice(0, 2).join(" "))}</div></div>`);
      const b = store.find("branches", c.branchId) || branches[0];
      const q = quote(b, c);
      pin.addEventListener("click", () => UI.toast(`${q.dist} km desde ${b.name} · ${U.money(q.cost)}`, "info", c.name));
      map.appendChild(pin);
    });
    return map;
  }

  function calculator() {
    const clients = store.all("clients");
    const branches = store.all("branches");
    const card = U.el(`<div class="card card-pad"><div class="flex items-center gap-3" style="margin-bottom:var(--sp-4)"><span class="stat-ico" style="width:34px;height:34px;margin:0;color:var(--aqua-glow)">${icon("money")}</span><div><h3>Calculadora de tarifa</h3><div class="sub muted">Cálculo automático por distancia</div></div></div></div>`);
    const form = U.el(`<div class="form-grid"></div>`);
    form.innerHTML = `
      <div class="field col-2"><label>Cliente destino</label><select data-client>${clients.map((c) => `<option value="${c.id}">${U.escape(c.name)}</option>`).join("")}</select></div>
      <div class="field col-2"><label>Sucursal origen</label><select data-branch>${branches.map((b) => `<option value="${b.id}">${U.escape(b.name)}</option>`).join("")}</select></div>`;
    card.appendChild(form);
    const out = U.el(`<div style="margin-top:var(--sp-3)"></div>`);
    card.appendChild(out);
    const recalc = () => {
      const c = store.find("clients", form.querySelector("[data-client]").value);
      const b = store.find("branches", form.querySelector("[data-branch]").value);
      if (!c || !b) return;
      const q = quote(b, c);
      out.innerHTML = `
        <div class="kpi-strip card card-pad" style="background:var(--surface-2)">
          <div class="kpi-mini"><span class="v">${q.dist} km</span><span class="l">Distancia</span></div>
          <div class="kpi-mini"><span class="v">${U.money(b.ratePerKm)}</span><span class="l">Tarifa/km</span></div>
          <div class="kpi-mini"><span class="v" style="color:var(--verde-zintro)">${U.money(q.cost)}</span><span class="l">Costo de envío</span></div>
        </div>
        <button class="btn btn-primary w-full" style="margin-top:12px" data-program>${icon("truck")} Programar envío (${U.money(q.cost)})</button>`;
      out.querySelector("[data-program]").addEventListener("click", () => {
        store.create(COL, { clientId: c.id, branchId: b.id, status: "programado", weightTon: U.round(1 + Math.random() * 5, 1), cost: q.cost, distance: q.dist, date: new Date().toISOString() });
        UI.toast(`Envío a ${c.name} programado`, "ok", U.money(q.cost));
      });
    };
    form.querySelector("[data-client]").addEventListener("change", recalc);
    form.querySelector("[data-branch]").addEventListener("change", recalc);
    setTimeout(recalc, 0);
    return card;
  }

  function render(view) {
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M7", title: "Mapeo de Zonas y Envíos", desc: "Geolocalización de clientes, cálculo automático de tarifa por distancia y optimización de rutas de reparto." }));

    const shipments = ctx.scope(store.all(COL));
    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Envíos activos", value: shipments.filter((s) => s.status !== "entregado").length, icon: "truck", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "En ruta", value: shipments.filter((s) => s.status === "en ruta").length, icon: "pin", accent: "var(--rojo-oxido-2)" }),
      UI.statCard({ label: "Toneladas en tránsito", value: U.round(U.sum(shipments.filter((s) => s.status !== "entregado"), "weightTon"), 1) + " t", icon: "box", accent: "var(--beige-arena)" }),
      UI.statCard({ label: "Zonas de cobertura", value: store.all("branches").length, icon: "target", accent: "var(--verde-zintro)" }),
    ].join("");
    view.appendChild(kpis);

    const grid = U.el(`<div class="grid" style="grid-template-columns:1.5fr 1fr;gap:var(--sp-4);margin-bottom:var(--sp-4)"></div>`);
    const mapCard = U.el(`<div class="card card-pad"><div class="flex items-center justify-between" style="margin-bottom:var(--sp-3)"><div><h3>Mapa de zonas de entrega</h3><div class="sub muted">Sucursales (rojo) · Clientes (aqua)</div></div><span class="badge info">${store.all("clients").length} clientes geolocalizados</span></div></div>`);
    mapCard.appendChild(buildMap());
    grid.appendChild(mapCard);
    grid.appendChild(calculator());
    view.appendChild(grid);

    const table = UI.crudTable({
      title: "Envíos y rutas", subtitle: "Seguimiento de reparto", icon: "truck",
      collection: COL, rows: shipments.slice().sort((a, b) => new Date(b.date) - new Date(a.date)),
      filters: [{ label: "Estatus", key: "status", options: ["programado", "en ruta", "entregado"] }],
      columns: [
        { key: "clientId", label: "Cliente", render: (r) => `<span class="cell-main">${U.escape(ctx.clientName(r.clientId))}</span>` },
        { key: "branchId", label: "Origen", render: (r) => U.escape(ctx.branchName(r.branchId)) },
        { key: "weightTon", label: "Peso", align: "right", render: (r) => `${r.weightTon} t` },
        { key: "cost", label: "Costo", align: "right", render: (r) => r.cost ? U.money(r.cost) : "—" },
        { key: "status", label: "Estatus", render: (r) => UI.badge(r.status, r.status === "entregado" ? "ok" : r.status === "en ruta" ? "info" : "warn") },
        { key: "date", label: "Fecha", render: (r) => U.relative(r.date) },
      ],
      onEdit: (r) => {
        UI.formModal({ title: "Actualizar envío", schema: [{ name: "status", label: "Estatus", type: "select", options: ["programado", "en ruta", "entregado"] }, { name: "weightTon", label: "Peso (ton)", type: "number", min: 0, step: "0.1" }], values: r, submitText: "Guardar", onSubmit: (d) => { store.update(COL, r.id, d); UI.toast("Envío actualizado", "ok"); } });
      },
      onDelete: async (r) => { if (await UI.confirm({ title: "Eliminar envío", message: "¿Eliminar este envío?", danger: true, confirmText: "Eliminar" })) { store.remove(COL, r.id); UI.toast("Envío eliminado", "info"); } },
    });
    view.appendChild(table);
    store.onView(COL, () => router.resolve());
  }

  router.register("envios", { title: "Zonas & Envíos", icon: "shipping", render });
})(window.MOTRAE);
