/* =====================================================================
   MOTRAE · Configuración de backend (preparado para producción)
   ---------------------------------------------------------------------
   Por defecto la app corre 100% en el navegador con persistencia local
   (localStorage). Este archivo es el ÚNICO punto que hay que tocar para
   conectar una base de datos real, autenticación y la IA de Claude.

   La función connect(M) se ejecuta al arrancar. Mientras esté en modo
   "local", la app usa el adaptador localStorage. Cambia ENABLED a true y
   completa las credenciales para migrar sin tocar las vistas ni los módulos.
   ===================================================================== */
(function (M) {
  M.config = {
    /* ---- Activar para usar backend real ---- */
    ENABLED: false,

    /* ---- Supabase (DB + Auth) ---- */
    supabase: {
      url: "https://TU-PROYECTO.supabase.co",
      anonKey: "TU_ANON_KEY",
    },

    /* ---- IA: endpoint propio que llama a la API de Claude ---- */
    aiEndpoint: "/api/ai", // POST { prompt, context } -> { text }

    /* ---- Punto de enganche ---- */
    connect(M) {
      if (!this.ENABLED) {
        // Modo demo: persistencia local. No se hace nada más.
        return;
      }

      /* ============================================================
         EJEMPLO de adaptador Supabase (descomenta e incluye el SDK):

         const sb = supabase.createClient(this.supabase.url, this.supabase.anonKey);

         M.core.store.use({
           __name: "supabase",
           hasData: async () => true,
           getAll: async (col)        => (await sb.from(col).select("*")).data || [],
           insert:  async (col, obj)  => (await sb.from(col).insert(obj).select().single()).data,
           update:  async (col,id,p)  => (await sb.from(col).update(p).eq("id",id).select().single()).data,
           remove:  async (col, id)   => !((await sb.from(col).delete().eq("id",id)).error),
           bulkSet: async (col, arr)  => { await sb.from(col).upsert(arr); },
         });

         // Nota: al usar Supabase, las operaciones son asíncronas. Conviene
         // adaptar el Store a async/await. La interfaz pública se mantiene.

         AUTENTICACIÓN:
         const { data } = await sb.auth.signInWithPassword({ email, password });
         M.state.user = data.user;  // sustituye el login demo de app.js

         IA (Claude) — sustituir M.core.ai.respond:
         M.core.ai.respond = async (prompt) => {
           const r = await fetch(this.aiEndpoint, {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({ prompt, context: { catalog: M.core.store.all("materials") } }),
           });
           return await r.json(); // { text, products? }
         };
         ============================================================ */
    },
  };
})(window.MOTRAE);
