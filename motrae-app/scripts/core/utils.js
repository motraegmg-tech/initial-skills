/* =====================================================================
   MOTRAE · Utilidades (formato, helpers DOM, ids)
   ===================================================================== */
(function (M) {
  const U = {};

  /* ---- IDs ---- */
  U.uid = (prefix = "id") =>
    `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

  /* ---- Formato ---- */
  const mxn = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
  const mxnC = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 });
  const numFmt = new Intl.NumberFormat("es-MX");

  U.money = (n) => mxn.format(Number(n) || 0);
  U.moneyC = (n) => mxnC.format(Number(n) || 0);
  U.num = (n) => numFmt.format(Number(n) || 0);
  U.compact = (n) => {
    n = Number(n) || 0;
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
    if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
    return String(n);
  };
  U.moneyCompact = (n) => "$" + U.compact(n);
  U.pct = (n) => `${Math.round(n)}%`;

  U.date = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
  };
  U.dateTime = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleString("es-MX", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  };
  U.relative = (iso) => {
    if (!iso) return "—";
    const diff = Date.now() - new Date(iso).getTime();
    const min = Math.round(diff / 60000);
    if (min < 1) return "ahora";
    if (min < 60) return `hace ${min} min`;
    const h = Math.round(min / 60);
    if (h < 24) return `hace ${h} h`;
    const d = Math.round(h / 24);
    return `hace ${d} d`;
  };
  U.today = () => new Date().toISOString();

  /* ---- Strings ---- */
  U.initials = (name = "") =>
    name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
  U.escape = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  U.capitalize = (s = "") => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---- DOM ---- */
  U.el = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  U.qs = (sel, root = document) => root.querySelector(sel);
  U.qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  U.on = (root, evt, sel, handler) => {
    root.addEventListener(evt, (e) => {
      const target = e.target.closest(sel);
      if (target && root.contains(target)) handler(e, target);
    });
  };
  U.debounce = (fn, ms = 250) => {
    let t;
    return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
  };

  /* ---- Math ---- */
  U.sum = (arr, key) => arr.reduce((a, x) => a + (Number(key ? x[key] : x) || 0), 0);
  U.clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  U.round = (n, d = 0) => Math.round(n * 10 ** d) / 10 ** d;
  U.distanceKm = (a, b) => {
    // distancia euclidiana sobre coords sintéticas (0-100) -> "km" demo
    const dx = (a.x - b.x), dy = (a.y - b.y);
    return U.round(Math.sqrt(dx * dx + dy * dy) * 0.9, 1);
  };

  M.core.utils = U;
})(window.MOTRAE);
