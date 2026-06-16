/* =====================================================================
   MOTRAE · M9 · Gestión de Empleados
   Directorio por sucursal, permisos y roles, registro de actividad/acceso.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "employees";

  const schema = () => [
    { name: "name", label: "Nombre completo", required: true, col2: true },
    { name: "role", label: "Puesto", placeholder: "Ejecutiva de Ventas" },
    { name: "branchId", label: "Sucursal", type: "select", options: ctx.branchOptions() },
    { name: "accessLevel", label: "Nivel de acceso", type: "select", options: ctx.ACCESS_LEVELS },
    { name: "status", label: "Estatus", type: "select", options: ["activo", "vacaciones", "inactivo"] },
    { name: "email", label: "Correo corporativo", type: "email", col2: true, placeholder: "nombre@motrae.mx" },
    { name: "phone", label: "Teléfono", type: "tel" },
  ];

  function openForm(row) {
    UI.formModal({
      title: row ? "Editar empleado" : "Agregar empleado",
      subtitle: row ? row.name : "Define puesto, sucursal y nivel de acceso al sistema",
      schema: schema(),
      values: row || { accessLevel: "vendedor", status: "activo", branchId: ctx.isAll() ? store.all("branches")[0].id : ctx.branchId() },
      submitText: row ? "Guardar" : "Crear empleado",
      wide: true,
      onSubmit: (d) => {
        if (row) { store.update(COL, row.id, d); UI.toast("Empleado actualizado", "ok", row.name); }
        else { store.create(COL, { ...d, lastAccess: new Date().toISOString() }); UI.toast("Empleado agregado", "ok", d.name); }
      },
    });
  }

  const accessBadge = (lvl) => {
    const map = { direccion: "info", admin: "bad", gerente: "sand", vendedor: "neutral" };
    const lbl = (ctx.ACCESS_LEVELS.find((a) => a.value === lvl) || {}).label || lvl;
    return UI.badge(lbl, map[lvl] || "neutral");
  };

  function render(view) {
    const rows = ctx.scope(store.all(COL));
    const actions = U.el(`<button class="btn btn-primary" data-add>${icon("plus")} Agregar empleado</button>`);
    actions.addEventListener("click", () => openForm(null));
    view.appendChild(UI.pageHead({ eyebrow: "Módulo M9", title: "Gestión de Empleados", desc: "Directorio de personal por sucursal, permisos y roles de acceso al sistema, y registro de actividad por usuario.", actions }));

    const kpis = U.el(`<div class="grid grid-4" style="margin-bottom:var(--sp-5)"></div>`);
    kpis.innerHTML = [
      UI.statCard({ label: "Personal", value: rows.length, icon: "employees", accent: "var(--aqua-glow)" }),
      UI.statCard({ label: "Activos", value: rows.filter((r) => r.status === "activo").length, icon: "check", accent: "var(--verde-zintro)" }),
      UI.statCard({ label: "Gerentes", value: rows.filter((r) => r.accessLevel === "gerente").length, icon: "shield", accent: "var(--beige-arena)" }),
      UI.statCard({ label: "Sucursales", value: new Set(rows.map((r) => r.branchId)).size, icon: "building", accent: "var(--rojo-oxido-2)" }),
    ].join("");
    view.appendChild(kpis);

    const grid = U.el(`<div class="grid" style="grid-template-columns:2fr 1fr;gap:var(--sp-4)"></div>`);

    const table = UI.crudTable({
      title: "Directorio de personal", subtitle: "Permisos y roles de acceso", icon: "employees",
      collection: COL, rows,
      searchKeys: ["name", "role", "email"],
      filters: [{ label: "Acceso", key: "accessLevel", options: ctx.ACCESS_LEVELS }, { label: "Sucursal", key: "branchId", options: ctx.branchOptions() }, { label: "Estatus", key: "status", options: ["activo", "vacaciones", "inactivo"] }],
      columns: [
        { key: "name", label: "Empleado", render: (r) => `<div class="flex items-center gap-3"><span class="avatar" style="width:34px;height:34px">${U.initials(r.name)}</span><div><div class="cell-main">${U.escape(r.name)}</div><div class="cell-sub">${U.escape(r.role || "—")}</div></div></div>` },
        { key: "branchId", label: "Sucursal", render: (r) => U.escape(ctx.branchName(r.branchId)) },
        { key: "accessLevel", label: "Acceso", render: (r) => accessBadge(r.accessLevel) },
        { key: "status", label: "Estatus", render: (r) => UI.badge(r.status || "activo", r.status === "activo" ? "ok" : r.status === "vacaciones" ? "warn" : "neutral") },
        { key: "lastAccess", label: "Último acceso", render: (r) => `<span class="cell-sub">${U.relative(r.lastAccess)}</span>` },
      ],
      addLabel: "Agregar empleado", onAdd: () => openForm(null), onEdit: openForm,
      onDelete: async (r) => { if (await UI.confirm({ title: "Eliminar empleado", message: `¿Eliminar a "${r.name}" del sistema?`, danger: true, confirmText: "Eliminar" })) { store.remove(COL, r.id); UI.toast("Empleado eliminado", "info"); } },
    });
    grid.appendChild(table);

    /* Registro de actividad / matriz de permisos */
    const side = U.el(`<div class="flex-col gap-4"></div>`);
    const act = U.el(`<div class="card"><div class="card-head"><h3>Actividad reciente</h3></div><div style="padding:var(--sp-2) 0"></div></div>`);
    rows.slice().sort((a, b) => new Date(b.lastAccess) - new Date(a.lastAccess)).slice(0, 6).forEach((e) => act.querySelector("div:last-child").appendChild(U.el(`<div style="display:flex;align-items:center;gap:10px;padding:9px var(--sp-5);border-bottom:1px solid var(--border-soft)"><span class="avatar" style="width:30px;height:30px;font-size:11px">${U.initials(e.name)}</span><div class="grow" style="min-width:0"><div class="cell-main" style="font-size:var(--fs-sm)">${U.escape(e.name)}</div><div class="cell-sub">${U.relative(e.lastAccess)}</div></div><span class="badge ${e.status === "activo" ? "ok" : "neutral"} plain" style="width:8px;height:8px;padding:0;border-radius:50%"></span></div>`)));
    side.appendChild(act);

    const perms = U.el(`<div class="card card-pad"><div class="flex items-center gap-2" style="margin-bottom:12px">${icon("shield")}<b>Matriz de permisos</b></div></div>`);
    [["Vendedor", "Ver y vender"], ["Gerente", "Ver, vender, editar, agregar"], ["Dirección", "Todo + finanzas"], ["Administrador", "Control total del sistema"]].forEach(([r, d]) => perms.appendChild(U.el(`<div style="display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--border-soft)"><b style="font-size:var(--fs-sm)">${r}</b><span class="cell-sub right">${d}</span></div>`)));
    side.appendChild(perms);
    grid.appendChild(side);

    view.appendChild(grid);
    store.onView(COL, () => router.resolve());
  }

  router.register("empleados", { title: "Empleados", icon: "employees", render });
})(window.MOTRAE);
