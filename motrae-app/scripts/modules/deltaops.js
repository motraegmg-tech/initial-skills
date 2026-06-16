/* =====================================================================
   MOTRAE · DELTA OPS
   Diagnóstico y optimización de planta en 7 pilares.
   ===================================================================== */
(function (M) {
  const { store, ui: UI, utils: U, ctx, icon, router } = M.core;
  const COL = "deltaops";

  const scoreClass = (s) => (s >= 80 ? "score-good" : s >= 70 ? "score-mid" : "score-low");
  const meterKind = (s) => (s >= 80 ? "" : s >= 70 ? "warn" : "bad");

  function ring(score) {
    const deg = U.round((score / 100) * 360, 1);
    const color = score >= 80 ? "var(--verde-zintro)" : score >= 70 ? "var(--warning)" : "var(--danger)";
    return `<div style="width:160px;height:160px;border-radius:50%;flex-shrink:0;background:conic-gradient(${color} ${deg}deg, var(--surface-3) ${deg}deg);display:grid;place-items:center;position:relative">
      <div style="width:120px;height:120px;border-radius:50%;background:var(--surface);display:grid;place-items:center;text-align:center">
        <div><div style="font-size:34px;font-weight:750;color:${color};line-height:1">${score}</div><div class="uppercase muted" style="font-size:9px">Índice DELTA</div></div>
      </div></div>`;
  }

  function editPillar(p) {
    UI.formModal({
      title: "Ajustar pilar", subtitle: p.name,
      schema: [
        { name: "score", label: "Puntuación (0-100)", type: "number", min: 0, max: 100, required: true },
        { name: "insight", label: "Hallazgo / recomendación", type: "textarea", col2: true },
      ],
      values: p, submitText: "Guardar",
      onSubmit: (d) => { store.update(COL, p.id, { score: U.clamp(Number(d.score), 0, 100), insight: d.insight }); UI.toast("Pilar actualizado", "ok", p.name); },
    });
  }

  function render(view) {
    const pillars = store.all(COL).sort((a, b) => a.n - b.n);
    const overall = Math.round(U.sum(pillars, "score") / (pillars.length || 1));

    view.appendChild(UI.pageHead({ eyebrow: "Motor de optimización", title: "DELTA OPS", desc: "Diagnóstico y optimización de la operación de planta en 7 pilares. Cuantifica las ineficiencias operativas y prioriza acciones de mayor impacto." }));

    /* Hero con índice global */
    const hero = U.el(`<div class="delta-hero"></div>`);
    const inner = U.el(`<div class="delta-score-ring"></div>`);
    inner.appendChild(U.el(ring(overall)));
    const txt = U.el(`<div class="grow"></div>`);
    const worst = pillars.slice().sort((a, b) => a.score - b.score)[0];
    const best = pillars.slice().sort((a, b) => b.score - a.score)[0];
    txt.innerHTML = `
      <div class="eyebrow" style="color:var(--verde-zintro)">Salud operativa global</div>
      <h2 style="margin:6px 0">${overall >= 80 ? "Operación optimizada" : overall >= 70 ? "Operación estable con oportunidades" : "Operación con áreas críticas"}</h2>
      <p class="dim">Tu planta opera a un índice de <b style="color:var(--text)">${overall}/100</b>. Mayor fortaleza: <b style="color:var(--verde-zintro)">${best.name}</b>. Foco prioritario: <b style="color:var(--rojo-oxido-2)">${worst.name}</b>.</p>
      <div class="flex gap-4" style="margin-top:var(--sp-4);flex-wrap:wrap">
        <div class="kpi-mini"><span class="v score-good">${pillars.filter((p) => p.score >= 80).length}</span><span class="l">Óptimos</span></div>
        <div class="kpi-mini"><span class="v score-mid">${pillars.filter((p) => p.score >= 70 && p.score < 80).length}</span><span class="l">En mejora</span></div>
        <div class="kpi-mini"><span class="v score-low">${pillars.filter((p) => p.score < 70).length}</span><span class="l">Críticos</span></div>
      </div>`;
    inner.appendChild(txt);
    hero.appendChild(inner);
    view.appendChild(hero);

    /* 7 pilares */
    const grid = U.el(`<div class="grid grid-3" style="margin-bottom:var(--sp-4)"></div>`);
    pillars.forEach((p) => {
      const card = U.el(`
        <div class="pillar">
          <div class="flex items-center justify-between">
            <span class="stat-ico" style="width:38px;height:38px;margin:0;color:var(--aqua-glow)">${icon(p.icon)}</span>
            <button class="icon-btn edit" title="Ajustar" data-edit style="width:30px;height:30px">${icon("edit")}</button>
          </div>
          <div class="p-num" style="margin-top:10px">PILAR ${p.n}</div>
          <h4>${U.escape(p.name)}</h4>
          <div class="p-score ${scoreClass(p.score)}">${p.score}<span style="font-size:14px;color:var(--text-muted)">/100</span></div>
          <div style="margin:10px 0">${UI.meter(p.score, meterKind(p.score))}</div>
          <div class="p-desc">${U.escape(p.desc)}</div>
          <div style="display:flex;gap:8px;padding-top:10px;border-top:1px solid var(--border-soft)"><span style="color:var(--aqua-glow);flex-shrink:0">${icon("spark")}</span><span class="cell-sub">${U.escape(p.insight)}</span></div>
        </div>`);
      card.querySelector("[data-edit]").addEventListener("click", (e) => { e.stopPropagation(); editPillar(p); });
      grid.appendChild(card);
    });
    view.appendChild(grid);

    /* Plan de acción priorizado */
    const plan = U.el(`<div class="card"><div class="card-head"><div class="flex items-center gap-3"><span class="stat-ico" style="width:34px;height:34px;margin:0;color:var(--verde-zintro)">${icon("target")}</span><div><h3>Plan de acción priorizado</h3><div class="sub">Ordenado por impacto potencial</div></div></div></div><div style="padding:var(--sp-2) 0"></div></div>`);
    const list = plan.querySelector("div:last-child");
    pillars.slice().sort((a, b) => a.score - b.score).slice(0, 4).forEach((p, i) => {
      list.appendChild(U.el(`<div style="display:flex;align-items:center;gap:14px;padding:13px var(--sp-5);border-bottom:1px solid var(--border-soft)">
        <span style="width:28px;height:28px;border-radius:8px;background:var(--surface-3);display:grid;place-items:center;font-weight:700;color:var(--rojo-oxido-2);flex-shrink:0">${i + 1}</span>
        <div class="grow"><div class="cell-main">${U.escape(p.name)}</div><div class="cell-sub">${U.escape(p.insight)}</div></div>
        ${UI.badge(p.score + "/100", meterKind(p.score) === "" ? "ok" : meterKind(p.score) === "warn" ? "warn" : "bad")}
      </div>`));
    });
    view.appendChild(plan);
    store.onView(COL, () => router.resolve());
  }

  router.register("deltaops", { title: "DELTA OPS", icon: "delta", render });
})(window.MOTRAE);
