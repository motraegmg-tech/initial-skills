# MOTRAE · Steel Intelligence Platform

Web app SaaS corporativa para **MOTRAE**, empresa de aceros. Centraliza la
operación de venta y control de **acero, tornillería, perfiles, lámina,
tubería, herrajes y residuos metálicos** en múltiples sucursales y bodegas, con
inteligencia operativa integrada.

> **La solución MOTRAE**: catálogo digital en tiempo real, mapeo geográfico de
> entregas, monetización de residuos (WASTE 2 VALUE), asistente de IA y
> diagnóstico de planta **DELTA OPS** en 7 pilares.

---

## 🚀 Cómo ejecutar

No requiere instalación, build ni dependencias. Es HTML/CSS/JS puro.

**Opción A — abrir directamente**
Abre `index.html` en el navegador (doble clic).

**Opción B — servidor local (recomendado)**
```bash
cd motrae-app
python3 -m http.server 8080
# luego abre http://localhost:8080
```

En la pantalla de inicio elige un perfil (Dirección / Gerente / Vendedor /
Administrador) y entra. Cada rol ve la información según sus permisos.

---

## ✨ Características clave

- **Personalización por sucursal y perfil** — selector de sucursal activa y
  vistas/permisos por rol.
- **Memoria persistente** — todos los cambios (crear, editar, eliminar) se
  guardan en `localStorage` y **no se pierden al recargar**.
- **CRUD completo** en cada módulo con botones **Agregar** y **Editar**.
- **Listo para escalar** a múltiples sucursales y para conectar una base de
  datos real (Supabase/PostgreSQL) y autenticación, sin tocar las vistas.
- **Diseño premium** minimalista, futurista e industrial con la paleta
  corporativa (gris, rojo óxido, verde zintro, verde oscuro, plata, negro,
  aqua oscuro, beige arena, platino, blanco).

---

## 🧩 Módulos

| # | Módulo | Qué incluye |
|---|--------|-------------|
| M1 | **Clientes** | Ficha 360°: datos fiscales (RFC), dirección de envío, historial de compras y dinero movido. |
| M2 | **Catálogo de Materiales** | Imagen, specs técnicas, SKU, precio, unidad, proveedor y **alertas de bajo stock**. |
| M3 | **Layout & Sucursales** | Mapa visual de racks y zonas por material, optimización de flujos estilo **Lean**. |
| M4 | **Residuos · WASTE 2 VALUE** | Registro por sucursal, trazabilidad y reportes de cumplimiento **NOM**. |
| M5 | **IA Integrada** | Asistente entrenado con el catálogo: disponibilidad, precios y **venta cruzada**. |
| M6 | **Analítica y Ventas** | Dashboards por rol, KPIs en tiempo real por sucursal y producto. |
| M7 | **Zonas & Envíos** | Geolocalización, **cálculo automático de tarifa por distancia** y rutas. |
| M8 | **Inventario y Stock Virtual** | Recepción de proveedor, **sincronización bodega → sucursal**, avisos de mínimo. |
| M9 | **Empleados** | Directorio por sucursal, permisos/roles y registro de actividad. |
| — | **DELTA OPS** | Diagnóstico y optimización de planta en **7 pilares** con índice global y plan de acción. |

---

## 🏗️ Arquitectura

```
motrae-app/
├── index.html                 # punto de entrada (carga scripts en orden)
├── styles/
│   ├── tokens.css             # paleta corporativa + design tokens
│   ├── base.css               # reset y tipografía
│   ├── layout.css             # shell (sidebar/topbar)
│   ├── components.css         # botones, cards, tablas, formularios, modales
│   └── modules.css            # estilos específicos (mapas, chat IA, layout, etc.)
├── scripts/
│   ├── core/
│   │   ├── namespace.js        # window.MOTRAE
│   │   ├── icons.js            # set de iconos SVG
│   │   ├── utils.js            # formato (MXN, fechas), helpers DOM
│   │   ├── store.js            # ⭐ capa de datos + patrón adaptador (persistencia)
│   │   ├── context.js          # sucursal activa, permisos por rol, catálogos
│   │   ├── seed.js             # datos de ejemplo (solo la primera vez)
│   │   ├── ui.js               # toasts, modales, formularios y tablas CRUD
│   │   └── router.js           # router por hash + registro de módulos
│   ├── modules/                # M1..M9 + dashboard + IA + DELTA OPS
│   └── app.js                  # bootstrap: login → shell → router
└── config/
    └── backend.js              # ⭐ único archivo a tocar para conectar DB/Auth/IA reales
```

### Capa de datos (persistencia)

El acceso a datos pasa por un **adaptador** (`store.js`). Hoy se usa
`LocalStorageAdapter`; la interfaz es:

```js
getAll(collection) · insert(col,obj) · update(col,id,patch) · remove(col,id) · bulkSet(col,arr)
```

Las vistas se suscriben con `store.onView(...)` y se re-renderizan
automáticamente al cambiar los datos.

---

## 🔌 Conectar a producción (DB real + Auth + IA)

Todo se habilita desde **`config/backend.js`** sin tocar los módulos:

1. **Base de datos / Auth** — pon `ENABLED: true`, completa las credenciales de
   Supabase y registra el adaptador (ejemplo comentado incluido):
   ```js
   M.core.store.use(SupabaseAdapter);  // misma interfaz → cero cambios en las vistas
   ```
2. **IA con Claude** — sustituye `M.core.ai.respond` por una llamada a tu
   endpoint (`aiEndpoint`) que invoque la API de Claude con el catálogo como
   contexto.

> Las colecciones del store (`clients`, `materials`, `branches`, `waste`,
> `sales`, `shipments`, `employees`, `movements`, `deltaops`) mapean 1:1 a
> tablas, lo que facilita el modelo de datos en PostgreSQL/Supabase.

---

## 💾 Datos y respaldo

Desde el botón **✦ (Datos y ajustes)** en la barra superior puedes:
- **Exportar** todos los datos a JSON (respaldo).
- **Importar** un respaldo.
- **Restaurar** los datos de ejemplo.
