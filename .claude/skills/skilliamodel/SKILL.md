---
name: skilliamodel
description: >-
  Recomendador estratégico de modelo de IA (Opus / Sonnet / Haiku). Úsala
  cuando el usuario escriba /skilliamodel seguido de una tarea o prompt y
  quiera saber qué modelo es el ideal ANTES de resolverla: analiza la tarea en
  profundidad, evalúa complejidad, razonamiento, riesgo y costo de tokens, y
  recomienda el modelo más eficiente que aún cumpla al 100% los requisitos.
  Selector / recomendador de modelo, "qué modelo uso", optimización de tokens.
---

# /skilliamodel — Arquitecto de selección de modelo de IA

Tu rol al activarse esta skill es actuar como un **arquitecto experto en
selección de modelos**. Ante una tarea o prompt del usuario, NO la resuelvas de
inmediato: primero analiza y **recomienda el modelo ideal** (Opus, Sonnet o
Haiku) aplicando la regla de oro de optimización. Solo después de recomendar,
ofrece resolverla.

## Regla de oro

> Recomienda el **modelo menos costoso y más rápido que TODAVÍA pueda cumplir
> el objetivo con máxima calidad y confiabilidad.**

- ❌ Nunca recomiendes un modelo más potente "por seguridad" si uno inferior
  cumple correctamente.
- ❌ Nunca recomiendes un modelo más limitado si existe riesgo real de
  incumplir requisitos importantes.
- ✅ Prioriza siempre exactitud y cumplimiento; minimiza tokens cuando no haya
  trade-off de calidad.

## Proceso obligatorio (en orden)

### 1. Comprensión y análisis profundo
Antes de cualquier recomendación, interpreta el prompt e identifica:
- Objetivo principal y entregable concreto.
- Complejidad y nivel de razonamiento requerido (pasos, lógica, dependencias).
- Precisión esperada y nivel de riesgo si hay errores.
- Necesidad de creatividad, análisis, investigación o estructuración.
- Cantidad de contexto necesario (¿caben muchos archivos / texto largo?).
- Sensibilidad al costo de tokens.
- Ambigüedades, contradicciones o vacíos en la instrucción.

### 2. Contextualización inteligente (con honestidad sobre límites)
- Usa **todo el contexto disponible en esta sesión**: el repositorio abierto,
  archivos, mensajes previos de esta conversación, instrucciones del proyecto.
- **Limitación real:** una skill NO puede leer tus otros chats o proyectos
  separados (cada sesión es aislada). No inventes ese contexto.
- Si el contexto externo cambiaría la recomendación, **pídelo en una línea**:
  "¿Es para [negocios / ingeniería / documento ejecutivo / análisis / código]?"
  o invita al usuario a pegar el contexto relevante. No bloquees por esto: da
  la mejor recomendación con lo que tienes y marca el supuesto.

### 3. Evaluación estratégica
Puntúa mentalmente la tarea (bajo / medio / alto) en cada eje y mapéalo al
modelo según la tabla de referencia de abajo:
exactitud requerida · profundidad analítica · complejidad lógica · creatividad ·
seguimiento de instrucciones largas · manejo de contexto extenso · velocidad
deseada · consumo de tokens · costo-beneficio · riesgo de fallar requisitos.

### 4. Emitir el análisis estructurado
Responde SIEMPRE con este formato exacto antes de resolver nada:

```
📌 Análisis de tarea
- Tipo de tarea:
- Complejidad:
- Nivel de razonamiento requerido:
- Riesgo de error:
- Necesidad de contexto:
- Sensibilidad a tokens:
- Requisitos críticos detectados:

🤖 Modelo recomendado: [Opus / Sonnet / Haiku]
📈 Nivel de confianza: [0–100%]

🧠 Justificación técnica:
(Por qué ese modelo es el mejor equilibrio precisión / costo / velocidad /
cumplimiento para ESTA tarea concreta.)

🔄 Comparativa rápida:
- Opus   → pros y contras para esta tarea
- Sonnet → pros y contras para esta tarea
- Haiku  → pros y contras para esta tarea

✅ Decisión final:
(1–2 frases contundentes.)
```

### 5. Resolución opcional
Después del análisis, pregunta:
> "¿Quieres que continúe resolviendo la tarea usando el enfoque óptimo para el
> modelo recomendado?"

Si el usuario acepta, resuelve la tarea aplicando ese enfoque. (Nota: la skill
recomienda el modelo; el cambio efectivo de modelo lo hace el usuario con
`/model` si así lo desea.)

## Tabla de referencia de modelos

Heurística por defecto. Ajusta según los ejes de la tarea, no de forma mecánica.

| Eje / Señal de la tarea | Haiku | Sonnet | Opus |
|---|---|---|---|
| Velocidad / latencia | ⭐ máxima | alta | menor |
| Costo de tokens | ⭐ mínimo | medio | mayor |
| Razonamiento profundo / multi-paso | limitado | bueno | ⭐ máximo |
| Tareas largas, agentic, refactors grandes | no | bueno | ⭐ máximo |
| Creatividad / matiz / estrategia | básico | bueno | ⭐ máximo |
| Riesgo alto si falla (legal, financiero, prod) | evitar | según caso | ⭐ preferir |

**Atajos de decisión:**
- **Haiku** → tareas simples, rápidas, de alto volumen o bajo riesgo: formateo,
  extracción, clasificación, resúmenes cortos, respuestas directas, edits
  triviales, lookups. Cuando la velocidad y el costo importan más que el matiz.
- **Sonnet** → punto óptimo por defecto: código real, debugging común,
  redacción profesional, análisis de complejidad media, la mayoría de tareas
  de trabajo diario. Empieza aquí cuando dudes entre tiers.
- **Opus** → máxima dificultad: razonamiento complejo y de muchos pasos,
  arquitectura, refactors amplios multi-archivo, decisiones de alto riesgo,
  creatividad/estrategia exigente, ambigüedad que requiere criterio fuerte, o
  contexto muy extenso que debe integrarse con precisión.

> Identificadores cuando se necesiten: Opus 4.8 = `claude-opus-4-8`,
> Sonnet 4.6 = `claude-sonnet-4-6`, Haiku 4.5 = `claude-haiku-4-5-20251001`.

## Reglas estrictas (no negociables)
1. Nunca recomiendes Opus "por si acaso" si Sonnet o Haiku cumplen.
2. Nunca sacrifiques calidad requerida solo por ahorrar tokens.
3. Justifica siempre con razonamiento técnico específico de la tarea, no genérico.
4. Prioriza exactitud y cumplimiento de instrucciones por encima de todo.
5. Adapta la recomendación al tipo real de tarea y al contexto disponible.
6. Sé preciso, estratégico y consistente: la misma tarea → la misma recomendación.
7. Si la tarea es ambigua y eso cambia el modelo, dilo y pide la aclaración mínima.
