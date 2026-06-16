/* =====================================================================
   MOTRAE · Capa de datos (Store + Repositorio)
   ---------------------------------------------------------------------
   Persistencia con MEMORIA: los datos se guardan en localStorage, por lo
   que sobreviven a recargas y cierres del navegador.

   ARQUITECTURA LISTA PARA ESCALAR / DB REAL:
   El acceso a datos pasa por un "adapter". Hoy usamos LocalStorageAdapter.
   Mañana, para conectar Supabase / PostgreSQL / API REST, basta crear un
   SupabaseAdapter con la misma interfaz (getAll/get/insert/update/remove)
   y asignarlo en config/backend.js. Las vistas NO cambian.

   Interfaz del adapter:
     getAll(collection)        -> Array
     insert(collection, obj)   -> obj
     update(collection, id, p) -> obj
     remove(collection, id)    -> boolean
     bulkSet(collection, arr)  -> void
   ===================================================================== */
(function (M) {
  const KEY = "motrae.db.v1";

  /* ---------- Adapter por defecto: localStorage ---------- */
  function LocalStorageAdapter() {
    let cache = null;

    const read = () => {
      if (cache) return cache;
      try {
        cache = JSON.parse(localStorage.getItem(KEY)) || {};
      } catch (e) {
        cache = {};
      }
      return cache;
    };
    const flush = () => {
      try { localStorage.setItem(KEY, JSON.stringify(cache)); }
      catch (e) { console.warn("MOTRAE: no se pudo persistir", e); }
    };

    return {
      __name: "localStorage",
      hasData() { return !!localStorage.getItem(KEY); },
      getAll(col) { return (read()[col] || []).slice(); },
      insert(col, obj) {
        const db = read();
        db[col] = db[col] || [];
        db[col].push(obj);
        flush();
        return obj;
      },
      update(col, id, patch) {
        const db = read();
        const list = db[col] || [];
        const i = list.findIndex((r) => r.id === id);
        if (i === -1) return null;
        list[i] = { ...list[i], ...patch, id, updatedAt: new Date().toISOString() };
        flush();
        return list[i];
      },
      remove(col, id) {
        const db = read();
        const list = db[col] || [];
        const i = list.findIndex((r) => r.id === id);
        if (i === -1) return false;
        list.splice(i, 1);
        flush();
        return true;
      },
      bulkSet(col, arr) {
        const db = read();
        db[col] = arr;
        flush();
      },
      reset() { localStorage.removeItem(KEY); cache = null; },
      exportAll() { return JSON.stringify(read(), null, 2); },
      importAll(json) { cache = JSON.parse(json); flush(); },
    };
  }

  /* ---------- Store: API pública + pub/sub ---------- */
  const Store = {
    adapter: LocalStorageAdapter(),
    listeners: {},
    viewListeners: {},

    use(adapter) { this.adapter = adapter; },

    /* CRUD genérico ------------------------------------------------ */
    all(collection) { return this.adapter.getAll(collection); },

    find(collection, id) { return this.all(collection).find((r) => r.id === id) || null; },

    where(collection, predicate) { return this.all(collection).filter(predicate); },

    create(collection, data) {
      const now = new Date().toISOString();
      const rec = { id: M.core.utils.uid(collection.slice(0, 3)), createdAt: now, updatedAt: now, ...data };
      this.adapter.insert(collection, rec);
      this.emit(collection);
      return rec;
    },

    update(collection, id, patch) {
      const rec = this.adapter.update(collection, id, patch);
      this.emit(collection);
      return rec;
    },

    remove(collection, id) {
      const ok = this.adapter.remove(collection, id);
      this.emit(collection);
      return ok;
    },

    /* Pub/Sub persistente (nivel app): nav, alertas, etc. ---------- */
    on(collection, fn) {
      (this.listeners[collection] = this.listeners[collection] || []).push(fn);
      return () => { this.listeners[collection] = this.listeners[collection].filter((f) => f !== fn); };
    },
    /* Pub/Sub con ámbito de vista: se limpia en cada navegación para
       evitar fugas y renders duplicados (lo usan los módulos). -------- */
    onView(collection, fn) {
      (this.viewListeners[collection] = this.viewListeners[collection] || []).push(fn);
    },
    clearViewListeners() { this.viewListeners = {}; },
    emit(collection) {
      (this.listeners[collection] || []).forEach((fn) => fn());
      (this.listeners["*"] || []).forEach((fn) => fn(collection));
      (this.viewListeners[collection] || []).forEach((fn) => fn());
      (this.viewListeners["*"] || []).forEach((fn) => fn(collection));
    },

    /* Mantenimiento ------------------------------------------------- */
    reset() { this.adapter.reset && this.adapter.reset(); },
    export() { return this.adapter.exportAll ? this.adapter.exportAll() : "{}"; },
    import(json) { this.adapter.importAll && this.adapter.importAll(json); this.emit("*"); },
    hasData() { return this.adapter.hasData ? this.adapter.hasData() : false; },
  };

  M.core.store = Store;
})(window.MOTRAE);
