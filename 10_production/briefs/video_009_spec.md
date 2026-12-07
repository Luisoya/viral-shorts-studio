# VIDEO 009 — ESPECIFICACIÓN + METADATOS

> **Saltó por encima de una portería**
> Serie: *Humano vs. Límite* · Formato: RÉCORD + COMPARACIÓN (ancla cotidiana: la portería) · Hook: **Escala imposible**
> Estado: v1.0 · renderizado (`video_009.mp4`, 27,5 s, 825 frames) · 7 dic 2026
> **Prueba de estilo (una sola variable):** estética *stick figure* (fondo papel `#F6F3EC`, monigote de tinta `#141414`, acento rojo `#E8412C`). Mismo esqueleto, IK y timelines GSAP que el 007/008; solo cambia el dibujo.
> **Hipótesis:** si el estilo stick figure es más reconocible en el feed, la retención a 3 s mejorará frente a la mediana de los vídeos 007-008 (estilo oscuro de la serie).

## 1. Datos (verificados el 7 dic 2026)
| Dato | Valor | Fuente |
|---|---|---|
| Récord del mundo | **2,45 m** · Javier Sotomayor (CUB) · Salamanca · 27-07-1993 · vigente en 2026 | World Athletics · Guinness World Records "Highest high jump (male)" |
| Nadie más | Nadie más ha saltado por encima de 2,44 m | Guinness World Records |
| Más cerca | **2,43 m** · Mutaz Barshim (QAT) · Bruselas · 05-09-2014 · 2.ª mejor marca de la historia | World Athletics (resultados Diamond League Bruselas 2014) |
| Ancla | Larguero de portería: borde inferior a **2,44 m** | IFAB, Reglas de Juego, Regla 1 |

**Cálculos propios:** 2,45 − 2,44 = 1 cm · 2,45 − 2,43 = 2 cm · 2026 − 1993 = 33 años.
**Contexto en pantalla:** CÁMARA LENTA ×2 en los saltos · TIEMPO REAL en el hook · REGLA 1 · IFAB.

## 2. Storyboard (30 fps · 825 frames)
| # | Frames | Pantalla | Visual |
|---|---|---|---|
| 1 | 0-59 | **2,45 METROS** · POR ENCIMA DE UNA PORTERÍA | Fosbury en tiempo real sobre el larguero (portería vista de lado) |
| 2 | 60-119 | **UNA PORTERÍA: 2,44 M** · REGLA 1 · IFAB | Flecha de altura que crece, monigote al lado |
| 3 | 120-179 | **SU LISTÓN: 1 CM MÁS ARRIBA** | Lupa sobre larguero y listón |
| 4 | 180-239 | **SIN PÉRTIGA. SIN TRAMPOLÍN.** · SOLO SUS PIERNAS | Monigote mira el larguero y levanta el brazo |
| 5 | 240-314 | **JAVIER SOTOMAYOR** · CUBA · 1993 | Salto ×2, sello 2,45 M |
| 6 | 315-374 | **SALAMANCA, 27 JULIO 1993** · EN ESPAÑA | 1993 grande |
| 7 | 375-434 | **NADIE MÁS HA PASADO 2,44 M** · EN TODA LA HISTORIA | Monigotes grises por debajo de la línea, uno rojo por encima |
| 8 | 435-494 | **33 AÑOS SIN SUPERARSE** | Contador 1993 → 2026 |
| 9 | 495-554 | **EL QUE MÁS SE ACERCÓ…** | Silueta tapada + "?" · 6 frames de silencio |
| 10 | 555-644 | **MUTAZ BARSHIM** · CATAR · 2014 · 2,43 M · −2 CM | Salto ×2 con el récord en línea discontinua |
| 11 | 645-704 | **2 CM EN 33 AÑOS** | Lupa 2,43 vs 2,45 |
| 12 | 705-764 | **¿LO VERÁS BATIDO?** · COMENTA SÍ O NO | |
| 13 | 765-824 | Fuentes → fundido al hook (bucle) | |

## 3. QC
- [x] 1080×1920 · 30 fps · 825 frames · bucle (SSIM 0,996 entre frame 0 y 824)
- [x] 0 textos fuera de la zona segura (sonda por frame)
- [x] Audio propio: −14,2 LUFS · −1,6 dBTP
- [x] Sin fotos ni parecidos reales · nombres solo como texto
- [ ] Comparar retención a 3 s y % visto con 007 y 008 a las 48 h y a los 7 días (registrar en `11_analytics/`)

## 4. Metadatos
**Título:** Saltó por encima de una portería 🤯⚽
**Descripción:**
El 27 de julio de 1993, en Salamanca, Javier Sotomayor saltó 2,45 m: 1 cm más que el larguero de una portería de fútbol (2,44 m). Sin pértiga y sin trampolín, solo con sus piernas. Han pasado 33 años y nadie más ha superado los 2,44 m. El que más se acercó fue Mutaz Barshim, con 2,43 m en 2014: a 2 cm.
Diferencias y años: cálculo propio.
📄 Fuentes: World Athletics, récords de salto de altura: https://worldathletics.org/records/by-discipline/jumps/high-jump/outdoor/men · Guinness World Records, "Highest high jump (male)": https://www.guinnessworldrecords.com/world-records/highest-high-jump-male · World Athletics, resultados Bruselas 2014: https://worldathletics.org/competitions/diamond-league/memorial-van-damme-7065902/results/men/high-jump/final/result · IFAB, Reglas de Juego, Regla 1: https://theifab.com/laws/chapter/4
**Hashtags:** #atletismo #saltodealtura #sotomayor #record #salamanca #futbol #shorts
**Comentario fijado:** ¿Verás este récord batido? Sí o no 👇
