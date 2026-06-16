/* =====================================================================
   MOTRAE · Datos semilla (ejemplo)
   Se cargan SOLO la primera vez (si el store está vacío). A partir de ahí
   todo cambio del usuario persiste y NO se sobreescribe al recargar.
   ===================================================================== */
(function (M) {
  const seed = {};

  /* ---------- Sucursales / bodegas ---------- */
  seed.branches = [
    { id: "br_monterrey", name: "Monterrey Centro", type: "Matriz + Bodega", city: "Monterrey, NL", address: "Av. Industria del Acero 1200, Apodaca", manager: "Ricardo Salinas", x: 28, y: 34, ratePerKm: 18 },
    { id: "br_saltillo",  name: "Saltillo",         type: "Sucursal + Bodega", city: "Saltillo, COAH", address: "Blvd. Venustiano Carranza 4500", manager: "Mariana Téllez", x: 18, y: 46, ratePerKm: 20 },
    { id: "br_queretaro", name: "Querétaro",        type: "Sucursal",          city: "Querétaro, QRO", address: "Parque Industrial Jurica 88", manager: "Hugo Bernal", x: 55, y: 70, ratePerKm: 22 },
    { id: "br_cdmx",      name: "CDMX Vallejo",     type: "Sucursal + Bodega", city: "Ciudad de México", address: "Calz. Vallejo 1300, Azcapotzalco", manager: "Paola Cordero", x: 70, y: 82, ratePerKm: 25 },
  ];

  /* ---------- Empleados ---------- */
  seed.employees = [
    { id: "emp_1", name: "Ricardo Salinas", role: "Gerente de Sucursal", branchId: "br_monterrey", email: "ricardo.salinas@motrae.mx", accessLevel: "gerente", phone: "81 1234 5601", status: "activo", lastAccess: hoursAgo(2) },
    { id: "emp_2", name: "Diana Olvera",    role: "Ejecutiva de Ventas", branchId: "br_monterrey", email: "diana.olvera@motrae.mx",   accessLevel: "vendedor", phone: "81 1234 5602", status: "activo", lastAccess: hoursAgo(1) },
    { id: "emp_3", name: "Mariana Téllez",  role: "Gerente de Sucursal", branchId: "br_saltillo",  email: "mariana.tellez@motrae.mx", accessLevel: "gerente", phone: "84 4555 7810", status: "activo", lastAccess: hoursAgo(5) },
    { id: "emp_4", name: "Jorge Medina",    role: "Almacenista",         branchId: "br_saltillo",  email: "jorge.medina@motrae.mx",  accessLevel: "vendedor", phone: "84 4555 7811", status: "activo", lastAccess: hoursAgo(9) },
    { id: "emp_5", name: "Hugo Bernal",     role: "Gerente de Sucursal", branchId: "br_queretaro", email: "hugo.bernal@motrae.mx",   accessLevel: "gerente", phone: "44 2880 1190", status: "activo", lastAccess: hoursAgo(26) },
    { id: "emp_6", name: "Paola Cordero",   role: "Gerente de Sucursal", branchId: "br_cdmx",      email: "paola.cordero@motrae.mx", accessLevel: "gerente", phone: "55 7700 3320", status: "activo", lastAccess: hoursAgo(3) },
    { id: "emp_7", name: "Luis Fuentes",    role: "Dirección General",   branchId: "br_monterrey", email: "luis.fuentes@motrae.mx",  accessLevel: "direccion", phone: "81 1000 0001", status: "activo", lastAccess: hoursAgo(1) },
    { id: "emp_8", name: "Sofía Aranda",    role: "Ejecutiva de Ventas", branchId: "br_cdmx",      email: "sofia.aranda@motrae.mx",  accessLevel: "vendedor", phone: "55 7700 3321", status: "vacaciones", lastAccess: hoursAgo(72) },
  ];

  /* ---------- Clientes ---------- */
  seed.clients = [
    { id: "cl_1", name: "Construcciones del Norte SA", rfc: "CNO120304AB1", contact: "Ing. Alberto Ruiz", phone: "81 8123 4567", email: "compras@cnorte.mx", street: "Av. Constitución 980", city: "Monterrey, NL", zip: "64000", type: "Mayorista", branchId: "br_monterrey", totalSpent: 1845200, orders: 34, x: 31, y: 31 },
    { id: "cl_2", name: "Herrería Industrial López", rfc: "HIL980712Q3", contact: "Sr. Manuel López", phone: "81 8234 1100", email: "manuel@herrerialopez.mx", street: "Calle Hierro 45", city: "Apodaca, NL", zip: "66600", type: "Minorista", branchId: "br_monterrey", totalSpent: 268400, orders: 58, x: 24, y: 38 },
    { id: "cl_3", name: "Metálicos del Bajío", rfc: "MBA150620KL9", contact: "Lic. Karla Méndez", phone: "44 2210 8890", email: "karla@metbajio.mx", street: "Parque Ind. Querétaro L12", city: "Querétaro, QRO", zip: "76220", type: "Mayorista", branchId: "br_queretaro", totalSpent: 982300, orders: 21, x: 58, y: 66 },
    { id: "cl_4", name: "Estructuras Vallejo SC", rfc: "EVA071118RT2", contact: "Arq. Daniel Cano", phone: "55 5368 4420", email: "proyectos@estvallejo.mx", street: "Eje Central 220", city: "Ciudad de México", zip: "02300", type: "Mayorista", branchId: "br_cdmx", totalSpent: 1377800, orders: 27, x: 73, y: 80 },
    { id: "cl_5", name: "Talleres Saltillo Acero", rfc: "TSA110909MN4", contact: "Sr. Óscar Vega", phone: "84 4112 9090", email: "compras@tsacero.mx", street: "Blvd. Nazario Ortiz 800", city: "Saltillo, COAH", zip: "25100", type: "Minorista", branchId: "br_saltillo", totalSpent: 156900, orders: 41, x: 15, y: 49 },
    { id: "cl_6", name: "Grupo Constructor Aztlán", rfc: "GCA060501ZX8", contact: "Ing. Lucía Ferra", phone: "55 5520 7788", email: "lucia@aztlan.mx", street: "Periférico Norte 1450", city: "Ciudad de México", zip: "07700", type: "Mayorista", branchId: "br_cdmx", totalSpent: 2204500, orders: 19, x: 76, y: 86 },
  ];

  /* ---------- Catálogo de materiales ---------- */
  seed.materials = [
    mat("MTR-AC-1018-1/2", "Varilla corrugada 1/2\" Grado 42", "acero", "🪨", "Varilla de acero corrugado para refuerzo estructural, 12 m.", "Grado 42 · ASTM A615 · Ø 12.7 mm", "pieza", 248, "Aceros Monterrey SA", 1200, 300, "br_monterrey"),
    mat("MTR-AC-PTR-2x2", "Perfil PTR cuadrado 2\"x2\"", "perfiles", "🔲", "Perfil tubular estructural cuadrado calibre 14.", "2\"x2\" · cal. 14 · 6.10 m", "tramo", 412, "Perfiles del Bajío", 540, 150, "br_monterrey"),
    mat("MTR-LM-CR-1.2", "Lámina rolada en frío cal. 18", "lamina", "▦", "Lámina CR para troquelado y doblez, acabado liso.", "Cal. 18 · 1.22 x 2.44 m · 1.2 mm", "hoja", 685, "Ternium Distribución", 320, 120, "br_cdmx"),
    mat("MTR-TB-CED40-2", "Tubería acero al carbón Ced. 40 Ø2\"", "tuberia", "◎", "Tubería sin costura para conducción, cédula 40.", "Ø 2\" · Ced. 40 · 6 m · A53-B", "tramo", 928, "Tubos Industriales MX", 210, 80, "br_saltillo"),
    mat("MTR-TR-HEX-3/8", "Tornillo hexagonal 3/8\"x2\" G5", "tornilleria", "🔩", "Tornillo cabeza hexagonal grado 5, acabado zincado.", "3/8\"-16 x 2\" · Grado 5 · zincado", "caja-100", 540, "Fijaciones Industriales", 95, 40, "br_monterrey"),
    mat("MTR-TR-TUER-3/8", "Tuerca hexagonal 3/8\" G5", "tornilleria", "⬡", "Tuerca hexagonal grado 5 zincada, compatible 3/8\".", "3/8\"-16 · Grado 5 · zincado", "caja-200", 320, "Fijaciones Industriales", 38, 50, "br_queretaro"),
    mat("MTR-HR-BIS-4", "Bisagra industrial reforzada 4\"", "herrajes", "⚙", "Bisagra de acero para portones y estructuras pesadas.", "4\" · acero 3 mm · pin reforzado", "par", 168, "Herrajes del Norte", 24, 30, "br_saltillo"),
    mat("MTR-AC-ANG-2", "Ángulo estructural 2\"x2\"x1/4\"", "perfiles", "📐", "Ángulo de acero estructural laminado en caliente.", "2\"x2\" · 1/4\" · 6 m · A36", "tramo", 356, "Aceros Monterrey SA", 460, 140, "br_queretaro"),
    mat("MTR-LM-GAL-22", "Lámina galvanizada acanalada cal. 22", "lamina", "〰", "Lámina galvanizada para techumbre, perfil R101.", "Cal. 22 · 0.95 x 3.05 m · zintro", "hoja", 489, "Ternium Distribución", 880, 200, "br_cdmx"),
    mat("MTR-AC-PLAC-3/8", "Placa de acero A36 3/8\"", "acero", "▮", "Placa estructural A36 para bases y conexiones.", "3/8\" · 1.22 x 2.44 m · A36", "placa", 4180, "Aceros Monterrey SA", 64, 25, "br_monterrey"),
    mat("MTR-TR-AUTO-8", "Tornillo autoperforante #8 x 1\"", "tornilleria", "🔩", "Tornillo autoperforante punta broca para lámina.", "#8 x 1\" · punta broca · zincado", "caja-500", 285, "Fijaciones Industriales", 18, 35, "br_saltillo"),
    mat("MTR-TB-GAL-1", "Tubo galvanizado Ø1\" Ced. 40", "tuberia", "◯", "Tubo galvanizado para estructura ligera y barandal.", "Ø 1\" · Ced. 40 · 6 m · galvanizado", "tramo", 372, "Tubos Industriales MX", 300, 90, "br_queretaro"),
  ];

  /* ---------- Residuos (WASTE 2 VALUE) ---------- */
  seed.waste = [
    { id: "ws_1", type: "Rebaba de acero al carbón", category: "Metálico ferroso", branchId: "br_monterrey", quantity: 1.8, unit: "ton", date: daysAgo(3), status: "vendido", value: 9200, buyer: "Recicladora Acerera MTY", norm: "NOM-161-SEMARNAT-2011" },
    { id: "ws_2", type: "Recortes de lámina galvanizada", category: "Metálico no ferroso", branchId: "br_cdmx", quantity: 0.95, unit: "ton", date: daysAgo(6), status: "procesado", value: 6100, buyer: "—", norm: "NOM-161-SEMARNAT-2011" },
    { id: "ws_3", type: "Viruta de torno", category: "Metálico ferroso", branchId: "br_saltillo", quantity: 0.42, unit: "ton", date: daysAgo(1), status: "registrado", value: 2100, buyer: "—", norm: "NOM-052-SEMARNAT-2005" },
    { id: "ws_4", type: "Perfil dañado / scrap", category: "Metálico ferroso", branchId: "br_queretaro", quantity: 2.3, unit: "ton", date: daysAgo(9), status: "vendido", value: 11500, buyer: "Fundidora Bajío", norm: "NOM-161-SEMARNAT-2011" },
    { id: "ws_5", type: "Estopa y aceite residual", category: "Peligroso (RP)", branchId: "br_monterrey", quantity: 0.12, unit: "ton", date: daysAgo(12), status: "procesado", value: 0, buyer: "Gestor autorizado SEMARNAT", norm: "NOM-052-SEMARNAT-2005" },
  ];

  /* ---------- Movimientos de inventario (bitácora) ---------- */
  seed.movements = [
    { id: "mv_1", date: hoursAgo(3),  type: "Entrada proveedor", materialId: "mt_mtrac101812", materialName: "Varilla corrugada 1/2\" Grado 42", branchId: "br_monterrey", qty: 400, ref: "REM-04412", by: "Jorge Medina" },
    { id: "mv_2", date: hoursAgo(8),  type: "Transferencia",     materialId: "mt_mtrlmgal22", materialName: "Lámina galvanizada acanalada cal. 22", branchId: "br_queretaro", qty: 120, ref: "desde CDMX Vallejo", by: "Paola Cordero" },
    { id: "mv_3", date: daysAgo(2),   type: "Entrada proveedor", materialId: "mt_mtrtrhex38", materialName: "Tornillo hexagonal 3/8\"x2\" G5", branchId: "br_monterrey", qty: 60, ref: "REM-04388", by: "Diana Olvera" },
  ];

  /* ---------- Ventas (histórico para analítica) ---------- */
  seed.sales = buildSales();

  /* ---------- Envíos ---------- */
  seed.shipments = [
    { id: "sh_1", clientId: "cl_1", branchId: "br_monterrey", status: "en ruta", weightTon: 4.2, date: hoursAgo(4) },
    { id: "sh_2", clientId: "cl_4", branchId: "br_cdmx", status: "programado", weightTon: 2.1, date: hoursAgo(20) },
    { id: "sh_3", clientId: "cl_3", branchId: "br_queretaro", status: "entregado", weightTon: 6.8, date: daysAgo(2) },
    { id: "sh_4", clientId: "cl_5", branchId: "br_saltillo", status: "programado", weightTon: 1.4, date: hoursAgo(6) },
  ];

  /* ---------- DELTA OPS · 7 pilares ---------- */
  seed.deltaops = [
    { id: "do_1", n: 1, name: "Flujo de Materiales", icon: "layers", score: 78, desc: "Recorrido de material desde recepción hasta despacho.", insight: "Reubicar racks de tornillería cerca de andén reduce 14% el traslado interno." },
    { id: "do_2", n: 2, name: "Gestión de Inventario", icon: "inventory", score: 84, desc: "Exactitud de stock y rotación por SKU.", insight: "3 SKU con sobrestock representan $182K inmovilizados." },
    { id: "do_3", n: 3, name: "Logística y Envíos", icon: "truck", score: 71, desc: "Eficiencia de rutas y costo por entrega.", insight: "Consolidar entregas QRO-CDMX ahorraría 9% en combustible." },
    { id: "do_4", n: 4, name: "Aprovechamiento de Residuos", icon: "recycle", score: 66, desc: "Monetización y cumplimiento WASTE 2 VALUE.", insight: "Viruta sin vender acumulada equivale a $38K recuperables." },
    { id: "do_5", n: 5, name: "Productividad de Planta", icon: "factory", score: 73, desc: "Tiempos muertos y throughput por turno.", insight: "Turno nocturno opera al 61% de capacidad instalada." },
    { id: "do_6", n: 6, name: "Calidad y Cumplimiento", icon: "shield", score: 88, desc: "Certificados, NOM y trazabilidad de lote.", insight: "Cumplimiento normativo al día en las 4 sucursales." },
    { id: "do_7", n: 7, name: "Inteligencia de Datos", icon: "spark", score: 69, desc: "Centralización y uso de datos para decisiones.", insight: "Activar alertas de IA en 2 sucursales elevaría el índice a 82." },
  ];

  /* ============ helpers de generación ============ */
  function mat(sku, name, category, image, description, specs, unit, price, supplier, stock, minStock, branchId) {
    return { id: "mt_" + sku.replace(/[^a-z0-9]/gi, "").toLowerCase(), sku, name, category, image, description, specs, unit, price, supplier, stock, minStock, branchId };
  }
  function hoursAgo(h) { return new Date(Date.now() - h * 3600e3).toISOString(); }
  function daysAgo(d) { return new Date(Date.now() - d * 86400e3).toISOString(); }

  function buildSales() {
    const out = [];
    const clients = ["cl_1", "cl_2", "cl_3", "cl_4", "cl_5", "cl_6"];
    const branches = ["br_monterrey", "br_saltillo", "br_queretaro", "br_cdmx"];
    const sellers = ["emp_2", "emp_4", "emp_8", "emp_2"];
    const cats = ["acero", "perfiles", "lamina", "tuberia", "tornilleria", "herrajes"];
    let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let i = 0; i < 90; i++) {
      const b = Math.floor(rnd() * branches.length);
      const total = Math.round((4000 + rnd() * 60000) / 100) * 100;
      out.push({
        id: "sl_" + i,
        date: daysAgo(Math.floor(rnd() * 60)),
        clientId: clients[Math.floor(rnd() * clients.length)],
        branchId: branches[b],
        sellerId: sellers[b],
        category: cats[Math.floor(rnd() * cats.length)],
        items: 1 + Math.floor(rnd() * 8),
        total,
        status: rnd() > 0.15 ? "pagado" : "pendiente",
      });
    }
    return out;
  }

  /* ---------- API de seeding ---------- */
  M.core.seed = {
    data: seed,
    install(store, { force = false } = {}) {
      if (!force && store.hasData()) return false;
      if (force) store.reset();
      Object.keys(seed).forEach((col) => store.adapter.bulkSet(col, seed[col]));
      store.emit("*");
      return true;
    },
  };
})(window.MOTRAE);
