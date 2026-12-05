# ARQUITECTURA — PLANTILLA AUTOMÁTICA "¿TU RELOJ TE MIENTE?" (RANKING)

> Plantilla reutilizable derivada de `10_production/briefs/video_001_spec.md`.
> Alcance v1: **formato RANKING** de la serie *¿Tu reloj te miente?*. Los formatos VALIDACIÓN y COMPARACIÓN reutilizarán los mismos componentes en la v2.
> Estado: diseño, todavía sin código · Diciembre 2026.

---

## 0. Principios de diseño

1. **Los datos salen de la base, no se escriben a mano.** Todo número del vídeo procede de una fila `verificado` de `studies_database_v1.csv`. El sistema no deja introducir una cifra que no esté en la base.
2. **El ranking se calcula, no se introduce.** El orden se obtiene ordenando el margen de error. Si alguien introduce un ranking a mano, solo sirve para comprobar que coincide.
3. **Los textos salen de plantillas cerradas, no se redactan libremente.** Hooks, contexto y cierre se generan a partir de los patrones de `editorial_line.md` con huecos. El texto libre solo se acepta en dos campos, y siempre con aprobación humana.
4. **Un ranking solo compara lo comparable:** el mismo estudio, la misma variable, la misma condición y la misma métrica. Nunca se mezclan estudios.
5. **Dos puertas humanas obligatorias:** aprobar el guion generado y ver el vídeo final. La automatización quita el trabajo manual, no la responsabilidad editorial.

---

## 1. Entradas: qué introduce una persona y qué se deriva

### 1.1 Las 5 entradas pedidas, y lo que significan realmente
| Entrada pedida | Cómo se resuelve | Motivo |
|---|---|---|
| **DOI** | Entrada real. Localiza el `study_id` en el CSV | Es la clave de todo |
| **Dispositivo** | Entrada real (lista de 3 a 6 `row_id` o modelos del mismo estudio) | Se elige qué dispositivos entran |
| **Margen de error** | **Se deriva** de la fila verificada (`loa_low`/`loa_high`, `mape` o `bias`) | Escribir una cifra a mano es el mayor riesgo de error |
| **Ranking** | **Se calcula** ordenando por margen | Evita rankings incoherentes con el dato |
| **Dato sorprendente** | Entrada real (texto de 8 palabras como máximo, para el giro final), con su fuente obligatoria | Es el único texto creativo del vídeo |

### 1.2 Entrada mínima real de un vídeo
```
DOI + condición + lista de dispositivos (3-6) + giro (texto + fuente) [+ línea de conflicto de interés, si procede]
```

### 1.3 Campos que siempre requieren una persona
| Campo | Cuándo | Por qué no se automatiza |
|---|---|---|
| `twist.text` + `twist.source` | Siempre | Suele ser un dato del producto, no del estudio ("no tiene pantalla"). Hay que verificarlo aparte |
| `coi_line` | Si `funding_conflict = si` | Resumir un conflicto de interés sin distorsionarlo exige criterio |
| `insight` (escena opcional) | Si se quiere | Elegir qué dato secundario (por ejemplo, el sesgo) aporta historia |

---

## 2. Fuentes de datos

| Fuente | Contenido | Estado |
|---|---|---|
| `01_research/studies_database_v1.csv` | Filas de estudio y de dispositivo × condición | ✅ Existe |
| **`01_research/device_catalog.csv`** | Ficha de cada modelo: forma (silueta), pantalla sí/no, año de lanzamiento, nombre en pantalla, nombre corto | ⏳ **Nuevo. Imprescindible** |
| `00_strategy/editorial_line.md` | Patrones de hook y reglas | ✅ Existe (se traduce a `copy_templates.json`) |
| **`07_remotion/config/copy_templates.json`** | Plantillas de texto con huecos | ⏳ Nuevo |
| **`07_remotion/config/visual_system.json`** | Paleta, tipografías, escalas, temporización global | ⏳ Nuevo (sale de `video_001_spec.md`) |
| **`07_remotion/config/audio_library.json`** | Pistas a 120 BPM con licencia y mapa de efectos | ⏳ Nuevo |

### 2.1 `device_catalog.csv` (columnas)
`model_id` · `brand` · `model` · `display_name` (MAYÚSCULAS) · `short_name` · `form` (`watch_round` · `watch_square` · `ring` · `band_noscreen` · `forehead_patch` · `armband` · `chest_strap` · `earbud`) · `has_screen` · `release_year` · `fact_source` (URL) · `verified_by`

> Este catálogo evita errores como el de Somfit, que en el storyboard aparecía como reloj. La silueta sale de un dato verificado, no de una suposición.

---

## 3. Datos que llegan en el JSON del vídeo (`VideoSpec`)

El constructor genera un JSON por vídeo, `07_remotion/specs/video_XXX.json`. **Es el único archivo que lee Remotion.**

| Bloque | Campos | Origen |
|---|---|---|
| `meta` | `video_id`, `series = "reloj"`, `format = "ranking"`, `lang`, `spec_version`, `generated_at`, `approved_by`, `approved_at` | Sistema + puerta humana |
| `source` | `study_id`, `doi`, `authors_short`, `journal`, `year`, `n`, `criterion`, `variable`, `condition`, `condition_label`, `setting`, `funding_conflict`, `coi_line` | CSV (salvo `coi_line`, que es humano) |
| `metric` | `kind` (`loa` · `mape` · `bias`), `unit` (`lpm`, `%`, `ms`…), `unit_long` ("pulsaciones"…), `decimal_sep = ","` | CSV + tabla de unidades |
| `devices[]` | `rank`, `row_id`, `model_id`, `display_name`, `short_name`, `value`, `value_label` ("±25,0"), `form`, `silhouette_variant` (a/b), `model_status` | CSV + catálogo + cálculo |
| `insight?` | `rank`, `row_id`, `template_id`, `value`, `lines[]` | CSV + humano (opcional) |
| `twist` | `lead` ("EL MÁS PRECISO…"), `text` ("…NO TIENE PANTALLA"), `source_url`, `source_type` (`estudio` · `producto`) | Plantilla + humano |
| `hook` | `pattern_id`, `lines[]`, `hero_number` | Plantilla + cálculo |
| `closing` | `ratio_value`, `ratio_label`, `ratio_own_calc = true`, `context_lines[]`, `question` | Cálculo + plantilla |
| `timeline` | `scenes[]` (tipo, frame de inicio, duración, referencia a sus datos), `total_frames` | Constructor |
| `audio` | `music_id`, `sfx[]` (efecto, frame) | Biblioteca + timeline |
| `layout` | `px_per_unit_reveal`, `px_per_unit_stack`, `palette_by_rank` | Cálculo según los datos |
| `checks` | Resultado de cada validación (sección 6.3) | Validador |

---

## 4. Elementos visuales fijos

No cambian nunca entre vídeos de la serie. Viven en `visual_system.json`.

| Elemento | Valor fijo |
|---|---|
| Lienzo | 1080×1920 · 30 fps · fondo `#0B0D10` |
| Zonas seguras | Área útil x 120-960 · y 260-1480 (sección 1.1 de la spec del vídeo 001) |
| Tipografías | Inter Tight (Black, Bold, Medium) · JetBrains Mono Bold |
| Tamaños | Titular 72 (68 si no cabe) · ranking 160 · nombre 64 · valor 140 · etiquetas 28-40 |
| Color "verdad" | `#22E28A` (ECG, eje) |
| Escala de color del ranking | Degradado fijo de `#FF3B3B` (peor) a `#22E28A` (mejor), **repartido según el N de dispositivos** |
| Duración de escena | 60 frames (2,0 s) |
| Reglas de animación | Entrada de texto con resorte de 8 frames · barras desde el centro en 14 frames · cortes secos en el pulso |
| Tempo | 120 BPM |
| Siluetas | Las 10 SVG de `video_001_assets` (+ nuevas formas a medida que entren en el catálogo) |
| Ficha de fuente | Formato fijo: cita · n · criterio · conflicto de interés |
| Bucle | El último frame se funde con el número del hook |

**Escala de las barras (calculada, con regla fija):** `px_per_unit = 400 / max(value)`. La barra del peor dispositivo siempre mide 800 px y el resto son proporcionales. La escala nunca se ajusta "para que quede mejor".

---

## 5. Componentes y escenas reutilizables

### 5.1 Componentes (piezas visuales)
| Componente | Responsabilidad | Usado en |
|---|---|---|
| `Headline` | Titular de 1-2 líneas, ajuste automático 72→68 px, palabras resaltadas en color | Todas |
| `HeroNumber` | Número grande con contador opcional y pulso | Hook, laboratorio, ratio |
| `Counter` | Interpolación de enteros o decimales con formato local (coma) | Hook, laboratorio, ratio |
| `EcgTrace` | Trazo que se dibuja | Criterio |
| `TruthAxis` | Eje vertical de la "verdad" con etiqueta del criterio | Revelaciones, apilado |
| `MetricBar` | Barra según `metric.kind`: **centrada** (loa), **desde cero** (mape) o **con signo** (bias) | Revelaciones, apilado |
| `RankBadge` | "#N" en el color del puesto | Revelaciones, huecos |
| `Silhouette` | SVG según `form` + `variant`, con pop | Dispositivos, revelaciones, pregunta |
| `MysterySlot` | Silueta tapada con "?" | Suspense |
| `SlotList` | N huecos numerados | Presentación del ranking |
| `Pill` | Etiqueta (por ejemplo, "ESTUDIO 2022") | Contexto |
| `SourceCard` | Ficha de fuente + conflicto de interés | Cierre |
| `Shake` | Sacudida con decaimiento | Revelación del peor |
| `LoopBridge` | Fundido al número del hook | Cierre |
| `SceneFrame` | Contenedor de escena: zonas seguras, fondo y entrada global | Todas |

### 5.2 Escenas (tipos con datos)
| Tipo de escena | Equivale en el vídeo 001 | Datos que consume | ¿Obligatoria? |
|---|---|---|---|
| `HookScene` | 1 | `hook` | Sí |
| `DeviceLineupScene` | 2 | `devices[].form`, N | Sí |
| `CriterionScene` | 3 | `source.criterion` | Sí |
| `SampleScene` | 4 | `source.n`, `source.setting` | Sí |
| `RankingIntroScene` | 5 | N | Sí |
| `RevealScene` | 6, 8, 9, 10, 12 | `devices[i]`, `metric`, `layout` | Sí (N − 1 veces) |
| `InsightScene` | 7 | `insight` | Opcional (como máximo 1) |
| `SuspenseScene` ("QUEDAN DOS") | 11 | N | Solo si N ≥ 4 |
| `EmptySlotScene` ("EL MÁS PRECISO…") | 13 | `twist.lead` | Sí |
| `WinnerRevealScene` | 14 | `devices[0]`, `twist.text` | Sí |
| `StackCompareScene` | 15 | `devices[]` (el mejor y el peor resaltados) | Sí |
| `RatioScene` | 16 | `closing.ratio_*` | Sí |
| `ContextScene` | 17 | `closing.context_lines` | Sí |
| `QuestionScene` | 18 | `closing.question`, siluetas | Sí |
| `SourceScene` | 19 | `source`, `coi_line` | Sí |

### 5.3 Reglas del timeline (las calcula el constructor)
- N de dispositivos entre **3 y 6**.
- Escenas = 5 (intro) + (N − 1) revelaciones + [1 insight] + [1 suspense si N ≥ 4] + 1 hueco vacío + 1 ganador + 5 de cierre.
- **Duración = 2 s × número de escenas** → N = 3: 30-32 s · N = 6: 36-38 s. Siempre dentro de 20-45 s.
- Orden de revelación: del peor al mejor. El insight va siempre justo después de la revelación a la que se refiere.

---

## 6. Flujo completo: del CSV al vídeo final

```
[1] SELECCIÓN ──► [2] CONSTRUCCIÓN ──► [3] VALIDACIÓN ──► [4] PUERTA HUMANA 1 ──► [5] RENDER ──► [6] QC AUTOMÁTICO ──► [7] PUERTA HUMANA 2 ──► [8] PUBLICACIÓN Y REGISTRO
```

### 6.1 Selección
- **Entrada:** DOI + condición + dispositivos + giro (+ `coi_line`).
- Busca en el CSV todas las filas de ese `study_id` con `variable`, `condition` y métrica iguales.
- **Bloquea** si alguna fila no está en `verificado`, si hay menos de 3 dispositivos válidos o si se mezclan condiciones o métricas.

### 6.2 Construcción (`build_spec`)
1. Une cada fila con `device_catalog.csv` → `form`, `display_name` y `has_screen`.
2. Ordena por valor → `rank`. Asigna las variantes de silueta (a/b) si dos dispositivos comparten forma.
3. Calcula `value_label` (formato local), `px_per_unit` y la paleta por puesto.
4. Elige el hook según el patrón y lo rellena con el peor valor y `unit_long`.
5. Calcula el ratio peor/mejor (`ratio_own_calc = true`).
6. Genera `context_lines` a partir de `condition_label`, `year` y `model_status`. Si hay algún modelo `antiguo` o `descatalogado`, añade "NO SON MODELOS ACTUALES".
7. Construye el timeline (5.3) y el mapa de efectos de sonido relativo a cada escena.
8. Escribe `specs/video_XXX.json` y un **resumen legible** (`specs/video_XXX_review.md`): guion completo, datos con su `row_id` y avisos.

### 6.3 Validación (`lint_spec`): reglas automáticas
| Regla | Fuente |
|---|---|
| Todas las filas en `verificado` | `research_protocol.md` |
| Un solo estudio, condición y métrica | Principio 4 |
| 3 ≤ N ≤ 6 · duración entre 20 y 45 s | `editorial_line.md` §0.2 |
| ≤ 8 palabras por pantalla (salvo la ficha de fuente) | `editorial_line.md` §0.2 |
| Hook con un patrón permitido y sin hooks prohibidos ("Un estudio dice…", "[Marca] es una estafa"…) | `editorial_line.md` §2.4 |
| Modelo, año y condición presentes en pantalla | `editorial_line.md` §2.3 |
| `coi_line` obligatoria si `funding_conflict = si` | `positioning.md` §8 |
| `twist.source_url` obligatoria | Principio 3 |
| Ninguna silueta sin `form` verificado en el catálogo | Catálogo |
| Ninguna siglas estadística en pantalla (LoA, MAPE, ICC) | `editorial_line.md` §2.3 |
| Evidencia mínima de la serie (A/B, o 2 C concordantes) | `research_protocol.md` §3.2 |
| Ningún texto fuera de las zonas seguras (cálculo de cajas) | `visual_system.json` |

Si una regla falla, se **bloquea**. Nunca se publica con avisos pendientes.

### 6.4 Puerta humana 1: aprobación del guion
- Se revisa `video_XXX_review.md` + **6 fotogramas fijos** renderizados (hook, peor, ganador, apilado, contexto, fuente).
- La persona firma `meta.approved_by` y `approved_at`. Sin firma no hay render.

### 6.5 Render
- Remotion renderiza la composición `RelojRanking` con el JSON como props.
- Salida: `out/video_XXX.mp4` (H.264, 1080×1920, 30 fps).

### 6.6 QC automático
- Duración exacta = `timeline.total_frames`.
- Sonoridad −14 LUFS ±1 · pico real ≤ −1 dBTP.
- Resolución, fps y códec correctos.
- Fotograma 0 no negro (se ve el hook desde el primer frame).

### 6.7 Puerta humana 2: visionado final
- Se ve completo una vez, con la superposición de la interfaz de TikTok y Shorts.
- Checklist de `editorial_line.md` §8.

### 6.8 Publicación y registro
- Genera `video_XXX_metadata.md`: título, descripción con la cita, el DOI y el conflicto de interés, y hashtags.
- Escribe el `video_id` en la columna `video_ids` de las filas usadas del CSV.
- Añade el vídeo a `10_production/published/`.

---

## 7. Arquitectura en Remotion

### 7.1 Estructura de carpetas
```
07_remotion/
├── config/
│   ├── visual_system.json
│   ├── copy_templates.json
│   └── audio_library.json
├── specs/                      ← video_XXX.json + video_XXX_review.md (generados)
├── scripts/
│   ├── build_spec              ← CSV + catálogo + entradas → VideoSpec
│   ├── lint_spec               ← reglas de la sección 6.3
│   ├── render_stills           ← fotogramas para la puerta 1
│   ├── render_video            ← render final
│   └── qc_video                ← comprobaciones de la sección 6.6
├── public/
│   ├── svg/                    ← siluetas e iconos
│   ├── music/ · sfx/
└── src/
    ├── Root.tsx                ← registra la composición RelojRanking
    ├── schema/                 ← esquema de VideoSpec (validación de props)
    ├── system/                 ← theme, tipografías, escalas, formato numérico
    ├── components/             ← sección 5.1
    ├── scenes/                 ← sección 5.2 (un componente por tipo)
    └── templates/
        └── reloj-ranking/
            ├── RelojRanking.tsx    ← recorre timeline.scenes → <Sequence>
            └── sceneRegistry.ts    ← tipo de escena → componente
```

### 7.2 Decisiones técnicas
| Decisión | Elección | Motivo |
|---|---|---|
| Composiciones | **Una sola, `RelojRanking`**, con props = VideoSpec | Un vídeo nuevo es un JSON nuevo, no código nuevo |
| Duración | Calculada desde `timeline.total_frames` mediante los metadatos de la composición | N variable |
| Validación de props | Esquema tipado de VideoSpec en `src/schema` | Si el JSON está mal, falla antes de renderizar |
| Timeline | Lo construye el script, **no** el componente | La lógica se prueba fuera de Remotion y Remotion solo pinta |
| Escenas | Registro tipo → componente | Añadir un formato = añadir tipos de escena, sin tocar los existentes |
| Audio | Música + efectos de sonido generados desde `audio.sfx[]` | Sincronía automática con el timeline |
| Render en lote | Script que recorre `specs/` aprobados | Varios vídeos en una sola ejecución |
| Versionado | `spec_version` en el JSON y etiqueta de versión de la plantilla | Se puede re-renderizar un vídeo antiguo igual |

---

## 8. Skill recomendada

### `reloj-ranking-video`

**Cuándo se usa:** "genera el vídeo de ranking de *¿Tu reloj te miente?* para el DOI X en la condición Y con estos dispositivos".

**Qué hace:**
1. Lee el CSV y el catálogo, y comprueba que las filas están verificadas (se detiene si no).
2. Pide solo lo que falta: el giro con su fuente y la `coi_line` si procede.
3. Ejecuta `build_spec` → `lint_spec`.
4. Entrega el resumen de revisión + fotogramas y **espera aprobación** (puerta 1).
5. Tras la aprobación: `render_video` → `qc_video`.
6. Entrega el MP4 + `metadata.md` y actualiza `video_ids` en el CSV.

**Contenido de la skill:**
- `SKILL.md`: el flujo de arriba, las dos puertas humanas y lo que nunca se hace (inventar datos, saltarse la verificación, editar textos fuera de las plantillas).
- `references/`: esquema de VideoSpec, `copy_templates.json`, resumen de reglas de `editorial_line.md` y `research_protocol.md`, formato de `device_catalog.csv`.
- `scripts/`: los 5 scripts de la sección 7.1.

**Cuándo crearla:** cuando existan los scripts y la plantilla haya reproducido el vídeo 001 **idéntico** desde su JSON. Esa es la prueba de aceptación.

---

## 9. Orden de construcción (sin código todavía)

1. `device_catalog.csv` con los 6 modelos del vídeo 001.
2. Esquema de VideoSpec + `video_001.json` escrito a mano a partir de la spec.
3. Componentes y escenas en Remotion hasta que `video_001.json` renderice **idéntico** a la spec.
4. `build_spec` + `lint_spec`, hasta que generen el mismo `video_001.json` desde el CSV.
5. Prueba con un segundo estudio (por ejemplo, Dial 2025, FC en reposo, N = 4), para comprobar que la plantilla generaliza.
6. Crear la skill `reloj-ranking-video`.
