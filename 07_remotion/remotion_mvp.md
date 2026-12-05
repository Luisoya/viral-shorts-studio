# REMOTION MVP — VÍDEO 001

> Objetivo: **renderizar `specs/video_001.json` como un vídeo funcional de 38 s**, con el mínimo de piezas.
> Depende de: `ARCHITECTURE_reloj_ranking.md` · `specs/video_001.json` · `10_production/briefs/video_001_spec.md` · `video_001_assets` (10 SVG).
> Estado: diseño, todavía sin código · Diciembre 2026.

---

## 0. Qué es y qué no es el MVP

| Dentro del MVP | Fuera del MVP (siguientes versiones) |
|---|---|
| Una composición que lee `video_001.json` y renderiza las 19 escenas en su sitio exacto | `build_spec` (CSV → JSON): el JSON ya existe |
| Todos los textos y números leídos del JSON, sin ninguno escrito en el código | `lint_spec` y esquema tipado de props |
| Barras proporcionales: la escala se calcula en el render (`400 / max(value)` y `300 / max(value)`). `layout.px_per_unit_*` del JSON solo sirve para comprobar | Render en lote y scripts de QC |
| Música de fondo (si hay pista con licencia) | 13 efectos de sonido sincronizados |
| Marca de agua **"BORRADOR"** mientras `checks.status = "bloqueado"` | Sacudida, bucle, morfosis de siluetas, atenuaciones finas |
| Render local a MP4 | Otros formatos (VALIDACIÓN, COMPARACIÓN) |

**Principio del MVP:** demostrar que **un JSON produce un vídeo sin tocar código**. El pulido visual llega después.

> ⚠️ El JSON está en `checks.status = "bloqueado"`: las filas de Miller aún no están verificadas. El MVP **sí puede renderizar** para validar la arquitectura, pero con la marca de agua "BORRADOR" siempre visible. Ese vídeo no se publica.

---

## 1. Estructura de carpetas

```
07_remotion/
├── package.json
├── remotion.config.ts
├── tsconfig.json
├── specs/
│   └── video_001.json              ← ya existe
├── public/
│   ├── svg/                        ← los 10 SVG de video_001_assets
│   └── music/                      ← music_v001.mp3 (opcional en el MVP)
└── src/
    ├── index.ts                    ← registerRoot
    ├── Root.tsx                    ← composición "RelojRanking" con video_001.json
    ├── system/
    │   ├── theme.ts                ← colores fijos, tipografías, tamaños, zonas seguras
    │   ├── format.ts               ← formato de números (coma decimal)
    │   └── resolve.ts              ← traduce "devices[rank=6]", "closing.ratio"… a datos
    ├── components/                 ← 9 piezas (sección 2.1)
    ├── scenes/                     ← 8 escenas (sección 2.2)
    └── RelojRanking.tsx            ← recorre timeline.scenes → <Sequence> + registro
```

**Decisión:** `device_catalog.csv` **no se lee en el render.** Sus datos ya están dentro de `video_001.json` (`shape`, `icon_asset`). El render solo depende del JSON, como define la arquitectura.

---

## 2. Componentes React necesarios

### 2.1 Componentes base (9)
| Componente | Responsabilidad en el MVP | Simplificación respecto a la arquitectura |
|---|---|---|
| `SceneFrame` | Fondo `#0B0D10`, zonas seguras, contenedor absoluto | Superposición de zonas seguras activable para depurar |
| `Headline` | 1-2 líneas en MAYÚSCULAS, con una palabra resaltada en color | Sin autoajuste 72→68: tamaño fijo por escena |
| `HeroNumber` | Número grande con contador opcional (de → a) | Solo enteros (25, 53, 13) |
| `Silhouette` | Pinta un SVG de `public/svg` con escala de entrada | Pop simple, sin variantes |
| `EcgTrace` | Trazo de ECG que se revela de izquierda a derecha | Máscara de recorte en vez de stroke-dashoffset |
| `TruthAxis` | Eje vertical verde + etiqueta "ECG" | — |
| `ErrorBar` | Barra centrada de ancho `2 × value × px_per_unit` que crece desde el centro | Solo `metric.kind = "loa"` |
| `SourceCard` | Cita · n · criterio · conflicto de interés | — |
| `DraftWatermark` | "BORRADOR" en diagonal mientras `checks.status ≠ "aprobado"` | Nuevo, solo para el MVP |

### 2.2 Escenas (8 componentes para 19 escenas)
| Componente de escena | Cubre las escenas | Tipos del JSON |
|---|---|---|
| `TextHeroScene` | 1 · 4 · 16 · 17 | `HookScene`, `SampleScene`, `RatioScene`, `ContextScene` |
| `IconGridScene` | 2 · 18 | `DeviceLineupScene`, `QuestionScene` |
| `EcgScene` | 3 | `CriterionScene` |
| `SlotListScene` | 5 | `RankingIntroScene` |
| `RevealScene` | 6 · 7 · 8 · 9 · 10 · 12 · 14 | `RevealScene`, `InsightScene`, `WinnerRevealScene` (variantes por props) |
| `MysteryScene` | 11 · 13 | `SuspenseScene`, `EmptySlotScene` |
| `StackScene` | 15 | `StackCompareScene` |
| `SourceScene` | 19 | `SourceScene` |

**Registro:** un mapa "tipo del JSON → componente de escena". `RelojRanking` recorre `timeline.scenes` y coloca cada escena con su `from` y su `duration`. **No hay ningún frame escrito a mano en el código.**

---

## 3. Escenas que implementamos primero

Prioridad según el valor para validar la arquitectura: datos → cálculo → render.

| Fase | Escenas | Por qué primero |
|---|---|---|
| **P1 · Núcleo de datos** | `RevealScene` (6, 8, 9, 10, 12) + `StackScene` (15) | Demuestran lo más importante: valores del JSON → barras proporcionales calculadas |
| **P1 · Variantes** | `RevealScene` como insight (7) y como ganador (14) | Demuestran que una escena sirve para varios tipos por props |
| **P2 · Texto y números** | `TextHeroScene` (1, 4, 16, 17) + `SourceScene` (19) | Hook, ratio, contexto y fuente: credibilidad y cierre |
| **P3 · Resto** | `IconGridScene` (2, 18) · `SlotListScene` (5) · `MysteryScene` (11, 13) · `EcgScene` (3) | Ritmo y suspense. Imprescindibles para el vídeo completo, pero no prueban la arquitectura |

Con P1 + P2 ya se renderizan **13 de las 19 escenas** con datos reales.

---

## 4. Escenas que se pueden simplificar

| Escena | Spec completa | MVP |
|---|---|---|
| 1 · Hook | Contador + pulso de latido doble | Contador 0→25; **sin pulso** |
| 2 · Dispositivos | Pop escalonado cada 5 frames | Pop escalonado (se mantiene: es barato) |
| 3 · ECG | Trazo con brillo en los picos | Revelado por máscara, **sin brillo** |
| 5 · Huecos | Fade + desplazamiento escalonado | Fade escalonado, sin desplazamiento |
| 6 · #6 | Sacudida de pantalla | **Sin sacudida** |
| 7 · Insight | Flecha con doble rebote | Flecha estática con fade |
| 11 · Quedan dos | Zoom lento 1,00→1,08 | Se mantiene (una interpolación) |
| 13 · Hueco vacío | Contorno que palpita | Contorno estático |
| 14 · Ganador | Silueta grande que encoge + brillo | Silueta a tamaño final + brillo en la barra |
| 15 · Apilado | Atenuación animada a 0,30 | Opacidades finales desde el inicio |
| 16 · Ratio | Contador + pulso | Contador 1→13; **sin pulso** |
| 17 · Contexto | Rotación de la luna | Fade |
| 19 · Fuente | Bucle al número del hook | **Sin bucle** |
| Audio | Música + 13 efectos | **Solo música** (o silencio si aún no hay pista con licencia) |

**Regla:** se simplifica la **animación**, nunca el **contenido**. Textos, números, colores, posiciones y duraciones son los de la spec.

---

## 5. Assets requeridos

| Asset | Estado | Ubicación |
|---|---|---|
| 10 SVG (6 siluetas + cama + luna + flecha + ECG) | ✅ Generados | `public/svg/` |
| Inter Tight (Black, Bold, Medium) | Se carga por paquete | `@remotion/google-fonts` |
| JetBrains Mono (Bold) | Se carga por paquete | `@remotion/google-fonts` |
| `video_001.json` | ✅ Generado | `specs/` |
| `music_v001.mp3` | ⏳ Pendiente (opcional en el MVP) | `public/music/` |
| Efectos de sonido | ❌ Fuera del MVP | — |

---

## 6. Dependencias

| Dependencia | Uso |
|---|---|
| Node.js LTS (≥ 18) | Entorno de ejecución |
| `remotion` + `@remotion/cli` | Composición, Studio y render (incluye su propio FFmpeg y descarga Chrome Headless) |
| `react` + `react-dom` | Componentes |
| `typescript` | Tipos del JSON |
| `@remotion/google-fonts` | Inter Tight y JetBrains Mono |

**Punto de partida:** plantilla vacía de Remotion (`create-video`, plantilla *blank*, con TypeScript).
**Fuera del MVP:** zod, `@remotion/renderer` para lotes y librerías de animación externas.

> Requisito de entorno: la instalación necesita acceso a npm. Se hace en tu ordenador o en una sesión con red.

---

## 7. Orden de implementación

| Paso | Tarea | Entregable comprobable | Tiempo estimado |
|---|---|---|---|
| **0** | Crear el proyecto vacío, copiar los SVG y el JSON, cargar las fuentes | Remotion Studio abre una composición negra de 1140 frames | 30 min |
| **1** | `theme.ts`, `format.ts`, `SceneFrame`, `Headline`, `DraftWatermark` | Un titular del JSON visible en pantalla, con marca de agua | 1 h |
| **2** | `resolve.ts` + `RelojRanking` con el registro (cada escena todavía como marcador con su tipo y número) | Las 19 escenas cambian cada 2,0 s en Studio | 1 h |
| **3** | `TruthAxis` + `ErrorBar` + `RevealScene` | **Fotograma 330 (escena 6):** barra de 800 px en x 140-940 | 2 h |
| **4** | Variantes de `RevealScene` (insight y ganador) + `StackScene` | Fotogramas 380, 810 y 870 correctos | 1,5 h |
| **5** | `HeroNumber` + `TextHeroScene` + `SourceCard` / `SourceScene` | Escenas 1, 4, 16, 17 y 19 correctas | 1,5 h |
| **6** | `Silhouette` + `IconGridScene` + `SlotListScene` + `MysteryScene` + `EcgScene` | Las 19 escenas reales, ningún marcador | 2 h |
| **7** | Música (si la hay), render completo y comprobación de criterios | `out/video_001_draft.mp4` | 1 h |
| | **Total** | | **≈ 10-11 h** |

**Puntos de control:** al terminar cada paso se renderiza un fotograma fijo y se compara con `video_001_spec.md`. No se avanza con un paso roto.

---

## 8. Criterio de éxito

El MVP está **terminado** cuando se cumplen todos estos puntos:

### 8.1 Técnico
- [ ] `out/video_001_draft.mp4` se renderiza sin errores: **1080×1920 · 30 fps · 1140 frames · 38,0 s**.
- [ ] Las 19 escenas aparecen en su `from` exacto del JSON.
- [ ] La marca de agua "BORRADOR" es visible en todo el vídeo mientras `checks.status = "bloqueado"`.

### 8.2 Fidelidad a los datos
- [ ] **Ningún texto ni número escrito en el código.** Una búsqueda de "GARMIN", "25", "WHOOP" o "PANTALLA" en `src/` no devuelve nada.
- [ ] Anchos de barra exactos: Garmin 800 px · Somfit 406 · Oura 282 · Polar 141 · Apple 128 · WHOOP 61 (escala de revelación); 600 · 305 · 211 · 106 · 96 · 46 (escala apilada).
- [ ] Los textos en pantalla coinciden carácter a carácter con `video_001.json`.

### 8.3 Fidelidad visual (fotogramas fijos frente a la spec)
- [ ] Fotogramas **0, 330, 380, 810, 870, 930 y 1100**: posiciones dentro de ±10 px y colores exactos según la spec.
- [ ] Ningún texto dentro de las zonas reservadas de la interfaz.

### 8.4 Prueba de la arquitectura (la más importante)
- [ ] **Cambiar un valor solo en el JSON cambia el vídeo, sin tocar código.** Prueba: en una copia del JSON, poner el valor de Garmin a 20,0 (y su `value_label` a "±20,0") y renderizar. La escala se recalcula sola (20 px por lpm: la barra peor sigue midiendo 800 px y las demás crecen en proporción) y no se rompe nada.

Si 8.4 pasa, la arquitectura queda validada y se puede empezar con `build_spec` (CSV → JSON).
