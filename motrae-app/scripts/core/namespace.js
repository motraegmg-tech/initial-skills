/* =====================================================================
   MOTRAE · Namespace global
   Toda la app cuelga de window.MOTRAE para evitar contaminar el scope
   y permitir cargar los scripts como <script> clásicos (corre con solo
   abrir index.html, sin build ni servidor).
   ===================================================================== */
window.MOTRAE = window.MOTRAE || {
  version: "1.0.0",
  modules: {},   // se registran los módulos de vista (M1..M9, dashboard, etc.)
  core: {},      // utilidades, store, ui, router
  state: {       // estado de sesión en memoria
    branchId: null,
    user: null,
    route: "dashboard",
  },
};
