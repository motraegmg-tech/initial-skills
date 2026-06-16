/* =====================================================================
   MOTRAE · Router (hash-based) + registro de módulos
   ===================================================================== */
(function (M) {
  const Router = {
    routes: {},
    current: null,
    container: null,

    register(id, def) { this.routes[id] = def; M.modules[id] = def; },

    init(container) {
      this.container = container;
      window.addEventListener("hashchange", () => this.resolve());
      this.resolve();
    },

    go(id) { if (location.hash !== "#" + id) location.hash = id; else this.resolve(); },

    resolve() {
      const id = (location.hash || "#dashboard").slice(1).split("/")[0];
      const def = this.routes[id] || this.routes.dashboard;
      this.current = id;
      M.state.route = id;
      M.core.store.clearViewListeners();
      this.container.innerHTML = "";
      const view = document.createElement("div");
      view.className = "view";
      this.container.appendChild(view);
      try {
        def.render(view);
      } catch (e) {
        console.error(e);
        view.innerHTML = `<div class="empty"><h4>Error al cargar el módulo</h4><p>${e.message}</p></div>`;
      }
      this.container.scrollTop = 0;
      M.core.nav && M.core.nav.highlight(id);
      document.dispatchEvent(new CustomEvent("motrae:route", { detail: { id } }));
    },
  };

  M.core.router = Router;
})(window.MOTRAE);
