/* =====================================================================
   MOTRAE · Bootstrap de la aplicación
   Login (demo) → Shell (sidebar + topbar) → Router
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;

  /* Estructura del menú */
  const NAV = [
    { group: "Principal", items: ["dashboard"] },
    { group: "Operación", items: ["catalogo", "inventario", "layout", "residuos"] },
    { group: "Comercial", items: ["clientes", "analitica", "envios"] },
    { group: "Inteligencia", items: ["ia", "deltaops"] },
    { group: "Administración", items: ["empleados"] },
  ];

  const ROLE_USERS = {
    direccion: "emp_7", gerente: "emp_1", vendedor: "emp_2", admin: "emp_7",
  };

  /* ---------------- Login (demo) ---------------- */
  function showLogin() {
    const roles = [
      { v: "direccion", t: "Dirección", d: "Visión global, finanzas y todas las sucursales" },
      { v: "gerente", t: "Gerente", d: "Operación y ventas de su sucursal" },
      { v: "vendedor", t: "Vendedor", d: "Catálogo, clientes y sus ventas" },
      { v: "admin", t: "Administrador", d: "Control total del sistema" },
    ];
    const auth = U.el(`
      <div class="auth">
        <div class="auth-card">
          <div class="brand">
            <span class="brand-mark">${icon("logo")}</span>
            <div><div class="brand-name">MOTRAE</div><div class="brand-sub">Steel Intelligence Platform</div></div>
          </div>
          <h2>Bienvenido</h2>
          <p class="sub">Selecciona tu perfil para entrar a la plataforma</p>
          <div class="auth-roles"></div>
          <button class="btn btn-primary w-full" data-enter>${icon("logout")} Entrar a MOTRAE</button>
          <p class="auth-note">Acceso de demostración · La autenticación real (Supabase Auth) se conecta en config/backend.js</p>
        </div>
      </div>`);
    const rolesBox = auth.querySelector(".auth-roles");
    let selected = "direccion";
    roles.forEach((r) => {
      const b = U.el(`<button class="auth-role ${r.v === selected ? "active" : ""}" data-role="${r.v}"><b>${r.t}</b><span>${r.d}</span></button>`);
      b.addEventListener("click", () => { selected = r.v; U.qsa(".auth-role", rolesBox).forEach((x) => x.classList.toggle("active", x.dataset.role === selected)); });
      rolesBox.appendChild(b);
    });
    auth.querySelector("[data-enter]").addEventListener("click", () => {
      const emp = store.find("employees", ROLE_USERS[selected]) || { name: "Usuario MOTRAE", branchId: "br_monterrey" };
      M.state.user = { ...emp, accessLevel: selected };
      M.state.branchId = (selected === "vendedor" || selected === "gerente") ? emp.branchId : "all";
      if (emp.id) store.update("employees", emp.id, { lastAccess: new Date().toISOString() });
      auth.remove();
      mountShell();
    });
    document.body.appendChild(auth);
  }

  /* ---------------- Shell ---------------- */
  function mountShell() {
    const app = U.el(`
      <div class="app" id="app">
        <div class="scrim"></div>
        <aside class="sidebar">
          <div class="brand">
            <span class="brand-mark">${icon("logo")}</span>
            <div><div class="brand-name">MOTRAE</div><div class="brand-sub">Steel Intelligence</div></div>
          </div>
          <button class="branch-switch" id="branchSwitch">
            <div class="lbl">Sucursal activa</div>
            <div class="val"><b id="branchName">Todas</b>${icon("chevronDown", 'style="width:16px;height:16px;color:var(--text-muted)"')}</div>
          </button>
          <nav class="nav" id="nav"></nav>
          <div class="sidebar-foot">
            <span class="avatar" id="userAvatar"></span>
            <div class="who grow"><b id="userName"></b><span id="userRole"></span></div>
            <button class="icon-btn" id="logoutBtn" title="Salir" style="width:32px;height:32px">${icon("logout")}</button>
          </div>
        </aside>
        <main class="main">
          <header class="topbar">
            <button class="icon-btn menu-toggle" id="menuToggle">${icon("menu")}</button>
            <div class="crumbs"><span>MOTRAE</span> ${icon("chevron", 'style="width:14px;height:14px"')} <b id="crumb">Resumen</b></div>
            <div class="search">${icon("search", 'style="width:16px;height:16px;color:var(--text-muted)"')}<input id="globalSearch" placeholder="Buscar materiales, clientes…"></div>
            <button class="icon-btn" id="alertsBtn" title="Alertas">${icon("bell")}<span class="dot" id="alertDot" style="display:none"></span></button>
            <button class="icon-btn" id="settingsBtn" title="Datos y ajustes">${icon("spark")}</button>
          </header>
          <div class="content" id="content"></div>
        </main>
      </div>`);
    document.body.appendChild(app);

    /* Usuario */
    U.qs("#userAvatar").textContent = U.initials(M.state.user.name);
    U.qs("#userName").textContent = M.state.user.name;
    U.qs("#userRole").textContent = (ctx.ACCESS_LEVELS.find((a) => a.value === M.state.user.accessLevel) || {}).label || "Usuario";

    buildNav();
    refreshBranchLabel();
    refreshAlerts();

    /* Branch switcher */
    U.qs("#branchSwitch").addEventListener("click", openBranchPicker);
    U.qs("#logoutBtn").addEventListener("click", () => { document.getElementById("app").remove(); M.state.user = null; showLogin(); });
    U.qs("#settingsBtn").addEventListener("click", openSettings);
    U.qs("#alertsBtn").addEventListener("click", showAlerts);
    U.qs("#menuToggle").addEventListener("click", () => app.classList.toggle("nav-open"));
    U.qs(".scrim").addEventListener("click", () => app.classList.remove("nav-open"));
    U.qs("#globalSearch").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.value.trim()) { M.state.search = e.target.value.trim(); router.go("ia"); setTimeout(() => { const inp = document.querySelector(".chat-input input"); if (inp) { inp.value = e.target.value; inp.form.dispatchEvent(new Event("submit")); } }, 100); } });

    document.addEventListener("motrae:route", (e) => {
      const def = M.modules[e.detail.id];
      if (def) U.qs("#crumb").textContent = def.title;
      app.classList.remove("nav-open");
    });

    store.on("*", () => { refreshAlerts(); });

    router.init(U.qs("#content"));
  }

  /* ---------------- Navegación ---------------- */
  function buildNav() {
    const nav = U.qs("#nav");
    nav.innerHTML = "";
    NAV.forEach((g) => {
      nav.appendChild(U.el(`<div class="nav-group-label">${g.group}</div>`));
      g.items.forEach((id) => {
        const def = M.modules[id];
        if (!def) return;
        const item = U.el(`<button class="nav-item" data-route="${id}"><span class="ico">${icon(def.icon)}</span><span class="grow">${def.title}</span><span class="nav-badge" data-badge="${id}" style="display:none"></span></button>`);
        item.addEventListener("click", () => router.go(id));
        nav.appendChild(item);
      });
    });
    M.core.nav = {
      highlight(id) { U.qsa(".nav-item", nav).forEach((n) => n.classList.toggle("active", n.dataset.route === id)); },
    };
  }

  function refreshAlerts() {
    const low = store.all("materials").filter((m) => m.stock <= m.minStock).length;
    const badge = document.querySelector('[data-badge="inventario"]');
    if (badge) { badge.style.display = low ? "inline-block" : "none"; badge.textContent = low; }
    const catBadge = document.querySelector('[data-badge="catalogo"]');
    if (catBadge) { catBadge.style.display = low ? "inline-block" : "none"; catBadge.textContent = low; }
    const dot = U.qs("#alertDot");
    if (dot) dot.style.display = low ? "block" : "none";
  }

  /* ---------------- Branch picker ---------------- */
  function refreshBranchLabel() {
    U.qs("#branchName").textContent = ctx.isAll() ? "Todas las sucursales" : ctx.branchName(M.state.branchId);
  }
  function openBranchPicker() {
    const body = U.el(`<div class="flex-col gap-2"></div>`);
    [{ id: "all", name: "Todas las sucursales", type: "Vista consolidada" }, ...store.all("branches")].forEach((b) => {
      const active = (M.state.branchId || "all") === b.id;
      const opt = U.el(`<button class="auth-role ${active ? "active" : ""}" style="display:flex;align-items:center;gap:12px"><span class="stat-ico" style="width:34px;height:34px;margin:0">${icon(b.id === "all" ? "layers" : "building")}</span><div><b>${U.escape(b.name)}</b><span>${U.escape(b.type || b.city || "")}</span></div></button>`);
      opt.addEventListener("click", () => { M.state.branchId = b.id; refreshBranchLabel(); refreshAlerts(); router.resolve(); m.close(); UI.toast(`Sucursal: ${b.name}`, "info"); });
      body.appendChild(opt);
    });
    const m = UI.modal({ title: "Cambiar sucursal activa", subtitle: "Personaliza la vista por sucursal", body });
  }

  /* ---------------- Alertas ---------------- */
  function showAlerts() {
    const low = store.all("materials").filter((m) => m.stock <= m.minStock);
    const body = U.el(`<div></div>`);
    if (!low.length) body.innerHTML = UI.empty("Todo en orden", "No hay alertas de inventario activas.", "check");
    else low.forEach((m) => body.appendChild(U.el(`<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border-soft)"><span class="thumb">${m.image}</span><div class="grow"><div class="cell-main">${U.escape(m.name)}</div><div class="cell-sub">${ctx.branchName(m.branchId)} · stock ${m.stock}/${m.minStock}</div></div>${UI.badge("Reabastecer", "bad")}</div>`)));
    UI.modal({ title: "Alertas de inventario", subtitle: `${low.length} material(es) bajo mínimo`, body });
  }

  /* ---------------- Settings: datos y persistencia ---------------- */
  function openSettings() {
    const body = U.el(`
      <div class="flex-col gap-4">
        <div class="card card-pad">
          <div class="flex items-center gap-2" style="margin-bottom:6px;color:var(--verde-zintro)">${icon("shield")}<b>Memoria persistente activa</b></div>
          <div class="cell-sub">Todos los cambios (crear, editar, eliminar) se guardan automáticamente en este navegador (localStorage) y NO se pierden al recargar. Para producción, conecta Supabase/PostgreSQL en <span class="mono">config/backend.js</span>.</div>
        </div>
        <div class="flex gap-2" style="flex-wrap:wrap">
          <button class="btn btn-ghost" data-export>${icon("download")} Exportar datos (JSON)</button>
          <button class="btn btn-ghost" data-import>${icon("layers")} Importar datos</button>
          <button class="btn btn-danger" data-reset>${icon("trash")} Restaurar datos de ejemplo</button>
        </div>
        <input type="file" accept="application/json" style="display:none" data-file>
      </div>`);
    const m = UI.modal({ title: "Datos y ajustes", subtitle: "Persistencia, respaldo y restauración", body, wide: true });
    body.querySelector("[data-export]").addEventListener("click", () => {
      const blob = new Blob([store.export()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "motrae-datos.json"; a.click();
      UI.toast("Respaldo exportado", "ok");
    });
    body.querySelector("[data-import]").addEventListener("click", () => body.querySelector("[data-file]").click());
    body.querySelector("[data-file]").addEventListener("change", (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { try { store.import(reader.result); UI.toast("Datos importados", "ok"); m.close(); router.resolve(); } catch { UI.toast("Archivo inválido", "bad"); } };
      reader.readAsText(file);
    });
    body.querySelector("[data-reset]").addEventListener("click", async () => {
      if (await UI.confirm({ title: "Restaurar datos de ejemplo", message: "Se borrarán tus cambios y se cargarán los datos de demostración. ¿Continuar?", danger: true, confirmText: "Restaurar" })) {
        M.core.seed.install(store, { force: true }); UI.toast("Datos restaurados", "ok"); m.close(); router.resolve(); refreshAlerts();
      }
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    // 1) Conectar backend real si está configurado (config/backend.js)
    if (M.config && typeof M.config.connect === "function") {
      try { M.config.connect(M); } catch (e) { console.warn("backend:", e); }
    }
    // 2) Sembrar datos de ejemplo la primera vez (persisten después)
    M.core.seed.install(store);
    // 3) Login
    showLogin();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window.MOTRAE);
