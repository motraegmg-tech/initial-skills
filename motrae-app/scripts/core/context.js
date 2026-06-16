/* =====================================================================
   MOTRAE · Contexto operativo (sucursal activa, permisos, catálogos)
   ===================================================================== */
(function (M) {
  const store = M.core.store;

  const CATEGORIES = [
    { value: "acero", label: "Acero" },
    { value: "tornilleria", label: "Tornillería" },
    { value: "perfiles", label: "Perfiles" },
    { value: "lamina", label: "Lámina" },
    { value: "tuberia", label: "Tubería" },
    { value: "herrajes", label: "Herrajes" },
    { value: "residuos", label: "Residuos metálicos" },
  ];

  const ACCESS_LEVELS = [
    { value: "vendedor", label: "Vendedor" },
    { value: "gerente", label: "Gerente" },
    { value: "direccion", label: "Dirección" },
    { value: "admin", label: "Administrador" },
  ];

  const Ctx = {
    CATEGORIES,
    ACCESS_LEVELS,
    catLabel: (v) => (CATEGORIES.find((c) => c.value === v) || {}).label || v,

    /* Sucursal activa ("all" = todas) ----------------------------- */
    branchId: () => M.state.branchId,
    isAll: () => !M.state.branchId || M.state.branchId === "all",
    branch: () => (Ctx.isAll() ? null : store.find("branches", M.state.branchId)),
    branchName: (id) => (store.find("branches", id) || {}).name || "—",

    /* Filtra colecciones por la sucursal activa ------------------- */
    scope: (rows) => (Ctx.isAll() ? rows : rows.filter((r) => r.branchId === M.state.branchId)),

    /* Lookups ----------------------------------------------------- */
    clientName: (id) => (store.find("clients", id) || {}).name || "—",
    employeeName: (id) => (store.find("employees", id) || {}).name || "—",
    branchOptions: (withAll = false) => {
      const opts = store.all("branches").map((b) => ({ value: b.id, label: b.name }));
      return withAll ? [{ value: "all", label: "Todas las sucursales" }, ...opts] : opts;
    },

    /* Permisos por rol -------------------------------------------- */
    role: () => (M.state.user || {}).accessLevel || "vendedor",
    can: (action) => {
      const r = Ctx.role();
      const matrix = {
        vendedor:  ["view", "sell"],
        gerente:   ["view", "sell", "edit", "add", "delete"],
        direccion: ["view", "sell", "edit", "add", "delete", "finance"],
        admin:     ["view", "sell", "edit", "add", "delete", "finance", "manage"],
      };
      return (matrix[r] || []).includes(action);
    },
  };

  M.core.ctx = Ctx;
})(window.MOTRAE);
