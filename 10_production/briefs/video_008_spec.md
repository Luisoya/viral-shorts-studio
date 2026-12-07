# VIDEO 008 — ESPECIFICACIÓN + METADATOS

> **8,95 metros: nadie lo supera desde 1991**
> Serie: *Humano vs. Límite* · Formato: EVOLUCIÓN (récord del mundo de salto de longitud) · Hook: **Escala imposible** + **récord congelado**
> Estado: v1.0 · renderizado (`video_008.mp4`, 32,0 s, 960 frames) · 7 dic 2026
> Reutiliza el sistema de rigs del 007: saltador animado (carrera con `gait`, batida, vuelo, caída) a la **misma escala que la regla** (84 px/m).

## 1. Datos (verificados el 7 dic 2026)
| Dato | Valor | Fuente |
|---|---|---|
| Récord vigente | **8,95 m** · Mike Powell (USA) · Tokio · 30-08-1991 · viento +0,3 m/s | World Athletics (records by discipline) · Guinness World Records "Farthest long jump (male)" |
| Récord anterior | **8,90 m** · Bob Beamon (USA) · Ciudad de México · 18-10-1968 · **en altitud** · mejoró el récord en 55 cm (8,35 → 8,90) | World Athletics · Olympics.com |
| Récord de 1935 | **8,13 m** · Jesse Owens (USA) · Ann Arbor · 25-05-1935 · no superado hasta 1960 | World Athletics (disciplina long jump) |
| Mejora máxima antes de Beamon | 15 cm por salto (1901-1967) | Guinness World Records, "1968: Longest Long-jump" |
| Ancla | Línea de triple FIBA: 6,75 m | FIBA Official Basketball Rules, art. 2 |

**Cálculos propios:** 8,95 − 6,75 = 2,20 m · 8,95 − 8,90 = 5 cm · 1960 − 1935 = 25 años · 1991 − 1968 = 23 años · 2026 − 1991 = 35 años · 9,00 − 8,95 = 5 cm.
**Contexto en pantalla:** EN ALTITUD (Beamon) · VIENTO +0,3 M/S (Powell) · CÁMARA LENTA ×2 en los saltos · TIEMPO REAL en el hook · "cálculo propio" en la comparación de años.

## 2. Storyboard (30 fps · 960 frames)
| # | Frames | Pantalla | Visual |
|---|---|---|---|
| 1 | 0-59 | **8,95 METROS** · NADIE LO SUPERA DESDE 1991 | Salto en tiempo real, contador 0,00 → 8,95 M, marca + sacudida |
| 2 | 60-119 | **MÁS LEJOS QUE UN TRIPLE** · línea FIBA 6,75 m | Aro en el 0, arco del triple a 6,75 m, Powell sentado en 8,95 |
| 3 | 120-179 | **2,20 M MÁS ALLÁ** | Barra que crece de 6,75 a 8,95 |
| 4 | 180-239 | **TODO EMPEZÓ EN 1935** · 3 RÉCORDS DEL MUNDO | Línea de tiempo 1935 · 1968 · 1991 · hoy |
| 5 | 240-314 | **1935 · JESSE OWENS** · 8,13 M | Salto ×2 con estela |
| 6 | 315-374 | **25 AÑOS SIN SUPERARSE** | Contador 1935 → 1960 |
| 7 | 375-449 | **1968 · BOB BEAMON** · EN ALTITUD · +55 CM DE GOLPE | Salto ×2, marca anterior 8,35 tenue |
| 8 | 450-509 | **ANTES: NUNCA MÁS DE 15 CM** · Beamon +55 cm | Dos barras 15 vs 55 |
| 9 | 510-569 | **23 AÑOS DESPUÉS. TOKIO.** | Silueta tapada + "?" · 6 frames de silencio al final |
| 10 | 570-659 | **1991 · MIKE POWELL** · VIENTO +0,3 M/S · +5 CM | Salto ×2 sobre la marca de 8,90 |
| 11 | 660-719 | **5 CM. Y SE ACABÓ.** | Lupa sobre 8,90 vs 8,95 |
| 12 | 720-779 | **DESDE ENTONCES: NADIE** | Contador 1991 → 2026 |
| 13 | 780-839 | **35 AÑOS. NADIE LO AGUANTÓ MÁS.** | Barras 25 · 23 · 35+ años · cálculo propio |
| 14 | 840-899 | **¿LLEGARÁ ALGUIEN A 9 METROS?** · COMENTA SÍ O NO | Línea de 9,00 parpadeando · faltan 5 cm |
| 15 | 900-959 | Fuentes → fundido al hook (bucle) | |

## 3. QC
- [x] 1080×1920 · 30 fps · 960 frames · bucle (SSIM 0,996 entre frame 0 y 959)
- [x] 0 textos fuera de la zona segura (sonda por frame)
- [x] Audio propio: −14,2 LUFS · −1,6 dBTP · 6 frames de silencio antes de Powell
- [x] Sin fotos ni parecidos reales · nombres solo como texto
- [ ] Prueba del profesional · registrar los datos en `studies_database` y el vídeo en `backlog.csv`

## 4. Metadatos
**Título:** 8,95 metros: nadie lo supera desde 1991 🏃‍♂️📏
**Descripción:**
El récord del mundo de salto de longitud cumple 35 años: 8,95 m de Mike Powell (Tokio, 1991). Antes, Bob Beamon había saltado 8,90 m en México 1968, en altitud, mejorando el récord en 55 cm de una sola vez (hasta entonces ninguna mejora había pasado de 15 cm). Y en 1935 Jesse Owens saltó 8,13 m, una marca que nadie superó hasta 1960. Powell lo batió por solo 5 cm… y desde entonces, nadie.
Años como récord y diferencias: cálculo propio.
📄 Fuentes: World Athletics, récords de salto de longitud: https://worldathletics.org/records/by-discipline/jumps/long-jump/all/men · Guinness World Records, "Farthest long jump (male)": https://www.guinnessworldrecords.com/world-records/farthest-long-jump-male · Guinness World Records, "1968: Longest Long-jump": https://www.guinnessworldrecords.com/news/2015/8/60/1968-longest-long-jump-392979 · FIBA Official Basketball Rules (línea de triple 6,75 m)
**Hashtags:** #atletismo #saltodelongitud #record #mikepowell #bobbeamon #cuerpohumano #shorts
**Comentario fijado:** ¿Alguien llegará a 9 metros? Sí o no 👇
