# initial-skills

Colección de skills personalizadas para Claude Code.

## Skills disponibles

### `/skilliamodel` — Arquitecto de selección de modelo de IA

Recomienda el modelo ideal (**Opus**, **Sonnet** o **Haiku**) para una tarea
**antes** de resolverla, aplicando la regla de oro: *el modelo menos costoso y
más rápido que aún cumpla el objetivo con máxima calidad*.

**Uso:**

```
/skilliamodel <tu prompt o tarea>
```

La skill responde con un análisis estructurado (tipo de tarea, complejidad,
riesgo, sensibilidad a tokens), el **modelo recomendado** con nivel de
confianza, justificación técnica y una comparativa rápida Opus / Sonnet /
Haiku. Después ofrece resolver la tarea con el enfoque óptimo.

> Nota: una skill se ejecuta dentro de la sesión actual y **no puede leer otros
> chats o proyectos separados**. Usa el contexto disponible (repo, archivos,
> esta conversación) y, si hace falta más contexto para acertar, lo pide.

Definición: [`.claude/skills/skilliamodel/SKILL.md`](.claude/skills/skilliamodel/SKILL.md)

## Estructura

```
.claude/skills/<nombre>/SKILL.md   # cada skill vive en su propia carpeta
```

Cada `SKILL.md` lleva frontmatter YAML (`name`, `description`) seguido de las
instrucciones en Markdown.
