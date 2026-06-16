/* =====================================================================
   MOTRAE · Librería de UI (componentes reutilizables)
   toast · modal · confirm · formularios dinámicos · tablas CRUD · helpers
   ===================================================================== */
(function (M) {
  const { utils: U, icon } = M.core;
  const UI = {};

  /* ---------------- Toast ---------------- */
  UI.toast = (msg, type = "ok", title) => {
    let stack = document.querySelector(".toast-stack");
    if (!stack) { stack = U.el(`<div class="toast-stack"></div>`); document.body.appendChild(stack); }
    const ic = { ok: "check", info: "bell", warn: "bell", bad: "close" }[type] || "check";
    const t = U.el(`
      <div class="toast ${type}">
        <span class="ico">${icon(ic)}</span>
        <div>${title ? `<b>${U.escape(title)}</b>` : ""}<span>${U.escape(msg)}</span></div>
      </div>`);
    stack.appendChild(t);
    setTimeout(() => { t.style.transition = "opacity .3s, transform .3s"; t.style.opacity = "0"; t.style.transform = "translateX(20px)"; setTimeout(() => t.remove(), 320); }, 3200);
  };

  /* ---------------- Modal base ---------------- */
  UI.modal = ({ title, subtitle, body, footer, wide = false, onClose }) => {
    const scrim = U.el(`<div class="modal-scrim"></div>`);
    const modal = U.el(`
      <div class="modal ${wide ? "wide" : ""}">
        <div class="modal-head">
          <div><h3>${U.escape(title || "")}</h3>${subtitle ? `<div class="sub">${U.escape(subtitle)}</div>` : ""}</div>
          <button class="icon-btn close-x" aria-label="Cerrar">${icon("close")}</button>
        </div>
        <div class="modal-body"></div>
        ${footer ? `<div class="modal-foot"></div>` : ""}
      </div>`);
    const bodyEl = modal.querySelector(".modal-body");
    if (typeof body === "string") bodyEl.innerHTML = body; else if (body) bodyEl.appendChild(body);
    if (footer) modal.querySelector(".modal-foot").appendChild(footer);
    scrim.appendChild(modal);
    document.body.appendChild(scrim);

    const close = () => { scrim.remove(); document.removeEventListener("keydown", esc); onClose && onClose(); };
    const esc = (e) => { if (e.key === "Escape") close(); };
    scrim.addEventListener("mousedown", (e) => { if (e.target === scrim) close(); });
    modal.querySelector(".close-x").addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return { el: modal, body: bodyEl, close };
  };

  /* ---------------- Confirm ---------------- */
  UI.confirm = ({ title = "¿Confirmar?", message = "", danger = false, confirmText = "Confirmar" }) =>
    new Promise((resolve) => {
      const foot = U.el(`<div class="flex gap-2">
        <button class="btn btn-ghost" data-no>Cancelar</button>
        <button class="btn ${danger ? "btn-primary" : "btn-tech"}" data-yes>${U.escape(confirmText)}</button>
      </div>`);
      const m = UI.modal({ title, body: `<p class="dim">${U.escape(message)}</p>`, footer: foot, onClose: () => resolve(false) });
      foot.querySelector("[data-no]").addEventListener("click", () => { resolve(false); m.close(); });
      foot.querySelector("[data-yes]").addEventListener("click", () => { resolve(true); m.close(); });
    });

  /* ---------------- Form dinámico ----------------
     schema: [{ name, label, type, options, required, placeholder, hint, value, col2, min, step }]
     types: text | number | currency | tel | email | date | select | textarea
  ------------------------------------------------- */
  UI.buildForm = (schema, values = {}) => {
    const form = U.el(`<form class="form-grid" autocomplete="off"></form>`);
    schema.forEach((f) => {
      const v = values[f.name] ?? f.value ?? "";
      const wrap = U.el(`<div class="field ${f.col2 ? "col-2" : ""}"></div>`);
      wrap.innerHTML = `<label>${U.escape(f.label)}${f.required ? '<span class="req">*</span>' : ""}</label>`;
      let input;
      if (f.type === "select") {
        input = U.el(`<select name="${f.name}"></select>`);
        (f.options || []).forEach((o) => {
          const val = typeof o === "object" ? o.value : o;
          const lbl = typeof o === "object" ? o.label : o;
          const opt = U.el(`<option value="${U.escape(val)}">${U.escape(lbl)}</option>`);
          if (String(val) === String(v)) opt.selected = true;
          input.appendChild(opt);
        });
      } else if (f.type === "textarea") {
        input = U.el(`<textarea name="${f.name}" placeholder="${U.escape(f.placeholder || "")}">${U.escape(v)}</textarea>`);
      } else {
        const t = f.type === "currency" || f.type === "number" ? "number" : (f.type || "text");
        input = U.el(`<input type="${t}" name="${f.name}" value="${U.escape(v)}" placeholder="${U.escape(f.placeholder || "")}" ${f.min != null ? `min="${f.min}"` : ""} ${f.step ? `step="${f.step}"` : ""}>`);
      }
      wrap.appendChild(input);
      if (f.hint) wrap.appendChild(U.el(`<span class="hint">${U.escape(f.hint)}</span>`));
      form.appendChild(wrap);
    });

    form.getData = () => {
      const data = {};
      schema.forEach((f) => {
        const node = form.querySelector(`[name="${f.name}"]`);
        let val = node.value.trim();
        if (f.type === "number" || f.type === "currency") val = val === "" ? null : Number(val);
        data[f.name] = val;
      });
      return data;
    };
    form.validate = () => {
      let ok = true;
      schema.forEach((f) => {
        const wrap = form.querySelector(`[name="${f.name}"]`).closest(".field");
        wrap.classList.remove("invalid");
        wrap.querySelector(".err")?.remove();
        if (f.required && !String(form.querySelector(`[name="${f.name}"]`).value).trim()) {
          ok = false;
          wrap.classList.add("invalid");
          wrap.appendChild(U.el(`<span class="err">Campo obligatorio</span>`));
        }
      });
      return ok;
    };
    return form;
  };

  /* ---------------- Form modal (Agregar / Editar) ---------------- */
  UI.formModal = ({ title, subtitle, schema, values = {}, submitText = "Guardar", wide = false, onSubmit }) => {
    const form = UI.buildForm(schema, values);
    const foot = U.el(`<div class="flex gap-2">
      <button class="btn btn-ghost" type="button" data-cancel>Cancelar</button>
      <button class="btn btn-primary" type="button" data-save>${icon("check")} ${U.escape(submitText)}</button>
    </div>`);
    const m = UI.modal({ title, subtitle, body: form, footer: foot, wide });
    const save = () => { if (!form.validate()) return; const res = onSubmit(form.getData()); if (res !== false) m.close(); };
    foot.querySelector("[data-cancel]").addEventListener("click", m.close);
    foot.querySelector("[data-save]").addEventListener("click", save);
    form.addEventListener("submit", (e) => { e.preventDefault(); save(); });
    return m;
  };

  /* ---------------- Componentes de presentación ---------------- */
  UI.statCard = ({ label, value, icon: ic = "box", trend, trendDir = "up", accent }) => `
    <div class="stat">
      <div class="stat-ico" ${accent ? `style="color:${accent}"` : ""}>${icon(ic)}</div>
      <div class="lbl">${U.escape(label)}</div>
      <div class="val">${value}</div>
      ${trend != null ? `<span class="trend ${trendDir}">${icon(trendDir === "up" ? "arrowUp" : "arrowDown")} ${trend}</span>` : ""}
    </div>`;

  UI.badge = (text, kind = "neutral") => `<span class="badge ${kind}">${U.escape(text)}</span>`;

  UI.meter = (pct, kind = "") => `<div class="meter ${kind}"><span style="width:${U.clamp(pct, 0, 100)}%"></span></div>`;

  UI.empty = (title, msg, ic = "box") => `
    <div class="empty"><div class="ico">${icon(ic)}</div><h4>${U.escape(title)}</h4><p>${U.escape(msg || "")}</p></div>`;

  /* ---------------- Tabla CRUD genérica ----------------
     config: {
       title, subtitle, icon, collection,
       columns: [{ key, label, render?(row), align?, className? }],
       rows: [...],
       searchKeys: [...], filters: [{ label, key, options }],
       onAdd(), onEdit(row), onDelete(row), addLabel,
       rowClick(row)
     }
  ------------------------------------------------- */
  UI.crudTable = (cfg) => {
    const state = { q: "", filters: {} };
    const card = U.el(`<div class="card"></div>`);

    const head = U.el(`
      <div class="card-head">
        <div class="flex items-center gap-3">
          ${cfg.icon ? `<span class="stat-ico" style="width:34px;height:34px;margin:0">${icon(cfg.icon)}</span>` : ""}
          <div><h3>${U.escape(cfg.title)}</h3>${cfg.subtitle ? `<div class="sub">${U.escape(cfg.subtitle)}</div>` : ""}</div>
        </div>
        ${cfg.onAdd ? `<button class="btn btn-primary" data-add>${icon("plus")} ${U.escape(cfg.addLabel || "Agregar")}</button>` : ""}
      </div>`);

    const toolbar = U.el(`<div class="toolbar"></div>`);
    if (cfg.searchKeys) {
      const fs = U.el(`<div class="filter-search">${icon("search")}<input placeholder="Buscar…"></div>`);
      fs.querySelector("input").addEventListener("input", U.debounce((e) => { state.q = e.target.value.toLowerCase(); paint(); }, 180));
      toolbar.appendChild(fs);
    }
    (cfg.filters || []).forEach((flt) => {
      const sel = U.el(`<select data-filter="${flt.key}"><option value="">${U.escape(flt.label)}</option></select>`);
      flt.options.forEach((o) => {
        const val = typeof o === "object" ? o.value : o;
        const lbl = typeof o === "object" ? o.label : o;
        sel.appendChild(U.el(`<option value="${U.escape(val)}">${U.escape(lbl)}</option>`));
      });
      sel.addEventListener("change", (e) => { state.filters[flt.key] = e.target.value; paint(); });
      toolbar.appendChild(sel);
    });
    toolbar.appendChild(U.el(`<div class="spacer"></div>`));
    const countPill = U.el(`<span class="count-pill"></span>`);
    toolbar.appendChild(countPill);

    const tableWrap = U.el(`<div class="table-wrap"></div>`);
    card.append(head, toolbar, tableWrap);

    if (cfg.onAdd) head.querySelector("[data-add]").addEventListener("click", cfg.onAdd);

    function filtered() {
      let rows = cfg.rows;
      if (state.q) rows = rows.filter((r) => (cfg.searchKeys || []).some((k) => String(r[k] ?? "").toLowerCase().includes(state.q)));
      Object.entries(state.filters).forEach(([k, v]) => { if (v) rows = rows.filter((r) => String(r[k]) === v); });
      return rows;
    }

    function paint() {
      const rows = filtered();
      countPill.textContent = `${rows.length} registro${rows.length === 1 ? "" : "s"}`;
      if (!rows.length) { tableWrap.innerHTML = UI.empty("Sin resultados", "Ajusta la búsqueda o agrega un nuevo registro.", cfg.icon); return; }
      const hasActions = cfg.onEdit || cfg.onDelete;
      const table = U.el(`<table class="data"><thead><tr></tr></thead><tbody></tbody></table>`);
      const tr = table.querySelector("thead tr");
      cfg.columns.forEach((c) => tr.appendChild(U.el(`<th class="${c.align === "right" ? "right" : ""}">${U.escape(c.label)}</th>`)));
      if (hasActions) tr.appendChild(U.el(`<th class="right">Acciones</th>`));
      const tbody = table.querySelector("tbody");
      rows.forEach((row) => {
        const rtr = U.el(`<tr></tr>`);
        cfg.columns.forEach((c) => {
          const td = U.el(`<td class="${c.align === "right" ? "right" : ""} ${c.className || ""}"></td>`);
          td.innerHTML = c.render ? c.render(row) : U.escape(row[c.key] ?? "—");
          rtr.appendChild(td);
        });
        if (hasActions) {
          const act = U.el(`<td><div class="row-actions"></div></td>`);
          const box = act.querySelector(".row-actions");
          if (cfg.onEdit) { const b = U.el(`<button class="icon-btn edit" title="Editar">${icon("edit")}</button>`); b.addEventListener("click", (e) => { e.stopPropagation(); cfg.onEdit(row); }); box.appendChild(b); }
          if (cfg.onDelete) { const b = U.el(`<button class="icon-btn del" title="Eliminar">${icon("trash")}</button>`); b.addEventListener("click", (e) => { e.stopPropagation(); cfg.onDelete(row); }); box.appendChild(b); }
          rtr.appendChild(act);
        }
        if (cfg.rowClick) { rtr.style.cursor = "pointer"; rtr.addEventListener("click", () => cfg.rowClick(row)); }
        tbody.appendChild(rtr);
      });
      tableWrap.innerHTML = "";
      tableWrap.appendChild(table);
    }

    paint();
    card.refresh = (newRows) => { if (newRows) cfg.rows = newRows; paint(); };
    return card;
  };

  /* ---------------- Page header helper ---------------- */
  UI.pageHead = ({ eyebrow, title, desc, actions }) => {
    const el = U.el(`
      <div class="page-head">
        <div>
          ${eyebrow ? `<div class="eyebrow">${U.escape(eyebrow)}</div>` : ""}
          <h1>${U.escape(title)}</h1>
          ${desc ? `<p>${U.escape(desc)}</p>` : ""}
        </div>
        <div class="page-actions"></div>
      </div>`);
    if (actions) el.querySelector(".page-actions").appendChild(actions);
    return el;
  };

  M.core.ui = UI;
})(window.MOTRAE);
