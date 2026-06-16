/* =====================================================================
   MOTRAE · Librería de iconos (SVG inline, estilo lineal moderno)
   Uso: MOTRAE.core.icon('dashboard')  ->  string SVG
   ===================================================================== */
(function (M) {
  const P = (d, extra = "") =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;

  const ICONS = {
    logo: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v6l9 4 9-4V7"/><path d="M12 11v6"/></svg>`,
    dashboard: P(`<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>`),
    clients: P(`<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 6.5a3 3 0 0 1 0 5.8"/><path d="M18 19a5 5 0 0 0-3-4.6"/>`),
    catalog: P(`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 4v16"/>`),
    layout: P(`<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12M15 3v6"/>`),
    waste: P(`<path d="M5 7h14l-1 13H6L5 7z"/><path d="M9 7V5h6v2"/><path d="M10 11v6M14 11v6"/>`),
    ai: P(`<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9 2.5h6"/><circle cx="9.5" cy="12.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.5" cy="12.5" r="1.2" fill="currentColor" stroke="none"/><path d="M2.5 12h2M19.5 12h2"/>`),
    analytics: P(`<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>`),
    shipping: P(`<path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>`),
    inventory: P(`<path d="M3 7l9-4 9 4v10l-9 4-9-4V7z"/><path d="M3 7l9 4 9-4M12 11v10"/>`),
    employees: P(`<circle cx="12" cy="7" r="3.2"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>`),
    delta: P(`<path d="M12 3l9 16H3l9-16z"/><path d="M12 9v5M12 17h.01"/>`),
    plus: P(`<path d="M12 5v14M5 12h14"/>`),
    edit: P(`<path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>`),
    trash: P(`<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>`),
    search: P(`<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>`),
    bell: P(`<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/>`),
    close: P(`<path d="M6 6l12 12M18 6L6 18"/>`),
    check: P(`<path d="M5 12l5 5 9-11"/>`),
    chevron: P(`<path d="M9 6l6 6-6 6"/>`),
    chevronDown: P(`<path d="M6 9l6 6 6-6"/>`),
    arrowUp: P(`<path d="M12 19V5M6 11l6-6 6 6"/>`),
    arrowDown: P(`<path d="M12 5v14M6 13l6 6 6-6"/>`),
    menu: P(`<path d="M4 6h16M4 12h16M4 18h16"/>`),
    money: P(`<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9v6M18 9v6"/>`),
    box: P(`<path d="M3 7l9-4 9 4v10l-9 4-9-4V7z"/><path d="M3 7l9 4 9-4"/>`),
    truck: P(`<path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>`),
    recycle: P(`<path d="M7 19l-3-5 3-1M4 14l3-5 3 2M17 5l3 5-3 1M20 10l-3 5-3-2M12 21l-3-3 3-2"/>`),
    bolt: P(`<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>`),
    pin: P(`<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/>`),
    factory: P(`<path d="M3 21V10l6 4V10l6 4V6l6 3v12H3z"/><path d="M7 21v-4M12 21v-4M17 21v-4"/>`),
    shield: P(`<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>`),
    send: P(`<path d="M4 12l16-7-7 16-2-7-7-2z"/>`),
    user: P(`<circle cx="12" cy="8" r="3.4"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>`),
    building: P(`<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>`),
    logout: P(`<path d="M14 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M9 12h11M16 8l4 4-4 4"/>`),
    download: P(`<path d="M12 3v12M7 11l5 5 5-5M5 20h14"/>`),
    spark: P(`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>`),
    target: P(`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>`),
    layers: P(`<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>`),
    cart: P(`<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2 12h11l2-8H6"/>`),
  };

  M.core.icon = (name, extra = "") => {
    const svg = ICONS[name] || ICONS.box;
    return extra ? svg.replace("<svg ", `<svg ${extra} `) : svg;
  };
  M.core.ICONS = ICONS;
})(window.MOTRAE);
