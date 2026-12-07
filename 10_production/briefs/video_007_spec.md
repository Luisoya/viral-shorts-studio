# VIDEO 007 — ESPECIFICACIÓN + METADATOS

> **36 metros antes de que reacciones**
> Serie: *Humano vs. Límite* · Formato: RANKING (con ancla humana) · Hook: **Escala imposible** + **Tú vs. élite** (`editorial_line.md` §1.4)
> Estado: v0.1 · diseño listo para producir (**990 frames = 33,0 s**) · 7 dic 2026
> **Novedad técnica:** primer vídeo con **deportistas animados** (rigs SVG propios, sin fotos ni parecidos reales).

## 0. Por qué este vídeo
- Repite el esqueleto de los dos Humano que más enganchan hasta ahora (**un solo número de velocidad + comparación con tu cuerpo**: 44 km/h, 100 m en 17 s), pero cambia el recurso: en vez de comparar contra "tu calle", se compara contra **tu propio reloj de reacción (0,23 s)**.
- Una sola unidad en todo el vídeo: **metros recorridos en 0,23 s** (regla 1.3.3). Los km/h son el dato de origen; los metros son la historia.
- El ranking se ordena solo (km/h = metros), sin mezclar categorías: son **récords Guinness de velocidad de salida del proyectil**, cada uno con su año.
- Giro: **el #1 no es una pelota** (es un volante de plumas). No se dice "el más rápido de todos los deportes": solo "de estos 5".

**Qué mejora frente a los vídeos anteriores**
1. Deportistas animados (rigs con pivotes, poses clave y holds), en lugar de texto + iconos.
2. Regla de metros con **escala fija** (21 px/m) que no se ajusta "para que quede bien".
3. **Tiempo real vs. cámara lenta ×4** siempre etiquetado en pantalla (honestidad visual).
4. Verificación por frames: cada rig se revisa en tira de fotogramas antes del render final.

## 1. Datos
| # | Deporte | Récord (velocidad de salida) | Quién · cuándo · condición | Fuente |
|---|---|---|---|---|
| 5 | Críquet | **161,3 km/h** | Shoaib Akhtar (PAK) · 22-02-2003 · Mundial, Newlands · medición electrónica | Guinness World Records, "Fastest delivery of a cricket ball (male)" |
| 4 | Béisbol | **105,8 mph = 170,27 km/h** | Aroldis Chapman (CUB) · 24-09-2010 · PETCO Park · Statcast | Guinness World Records, "Fastest baseball pitch (male)" |
| 3 | Tenis | **263 km/h** | Samuel Groth (AUS) · 09-05-2012 · **torneo Challenger** de Busan | Guinness World Records, "Fastest serve of a tennis ball (male)" |
| 2 | Pelota vasca (jai alai) | **305,77 km/h** | Ibon Aldazabal (ESP) · 24-11-2017 · Dania Beach (EE. UU.) | Guinness World Records, "Fastest Jai-Alai (Pelota) throw" |
| 1 | Bádminton | **565 km/h** | Satwiksairaj Rankireddy (IND) · 14-04-2023 · **prueba controlada** en fábrica Yonex, no partido | Guinness World Records, "Fastest badminton hit (male)" |

**Ancla humana (tu cuerpo):** tiempo de reacción simple visual medio = **231 ms** (213 ms corregido por retardos del equipo) · 1.469 adultos de 18 a 65 años · Woods et al., *Frontiers in Human Neuroscience*, 2015, DOI 10.3389/fnhum.2015.00131. En pantalla: **0,23 s**.

**Cálculos propios (velocidad ÷ 3,6 × 0,23 s):**
| Deporte | m/s | Metros en 0,23 s | En pantalla |
|---|---|---|---|
| Críquet | 44,81 | 10,31 | **10 M** |
| Béisbol | 47,30 | 10,88 | **11 M** |
| Tenis | 73,06 | 16,80 | **17 M** |
| Pelota vasca | 84,94 | 19,54 | **20 M** |
| Bádminton | 156,94 | 36,10 | **36 M** |

Razón bádminton ÷ críquet = 565 ÷ 161,3 = **3,5 veces** (cálculo propio, marcado como tal en la ficha de fuentes).

**Contexto obligatorio en pantalla (regla 0.3):**
- Bádminton: etiqueta **PRUEBA CONTROLADA** (no es un partido).
- Tenis: etiqueta **CHALLENGER** (la ATP no lo reconoce como récord de gira).
- Todos: etiqueta **REACCIÓN SIMPLE · ADULTO MEDIO** en la escena 2 (no es lo que ocurre en un partido: ahí hay anticipación y entrenamiento; esto es solo una referencia de tu cuerpo).
- Los 5 récords no se midieron igual (radar, Statcast, medición electrónica, prueba controlada). Va en la descripción, no se disimula.

## 2. Hook
**Frame 0:** regla de metros (0-40 m) con tu silueta a la izquierda. Un volante cruza la regla en **7 frames reales (0,23 s, etiqueta TIEMPO REAL)** y se clava en la marca de 36 m; el número **36 M** sube con contador y pulso.
Texto: **36 METROS** / **EN LO QUE TARDAS EN REACCIONAR** (5 palabras). Número visible desde el primer fotograma.

## 3. Historia principal
Tu cerebro necesita 0,23 s para empezar a reaccionar. Ponemos cinco récords del deporte a correr durante **ese mismo reloj**, de menor a mayor distancia, y vemos cuánto se ha alejado cada proyectil cuando tú apenas empiezas a moverte. El suspense: "el #1 no usa pelota". El golpe final: en la marca de 36 m **tu silueta empieza a levantar el brazo**.

## 4. Storyboard (30 fps · 990 frames · 15 escenas)
| # | Frames | Seg. | Pantalla (titular ≤ 8 palabras) | Visual / animación |
|---|---|---|---|---|
| 1 | 0-59 | 0-2 | **36 METROS** · EN LO QUE TARDAS EN REACCIONAR | Volante en tiempo real (7 f) → marca 36 m · contador + pulso · TÚ a la izquierda |
| 2 | 60-119 | 2-4 | **TU REACCIÓN: 0,23 S** · REACCIÓN SIMPLE · ADULTO MEDIO | TÚ + luz-estímulo · anillo de reloj que se llena en 0,23 s |
| 3 | 120-179 | 4-6 | **5 DEPORTES. UN RELOJ.** | 5 deportistas en pose de preparación (respiración idle), plano corto alternado |
| 4 | 180-239 | 6-8 | **¿CUÁNTO RECORRE CADA UNO?** · CÁMARA LENTA ×4 | Ranking con 5 huecos numerados · etiqueta ×4 se fija en esquina |
| 5 | 240-314 | 8-10,5 | **#5 CRÍQUET** · 161 KM/H · SHOAIB AKHTAR · 2003 | Bowler: carrera (ciclo *run*), salto, giro de brazo, suelta · bola cruza regla · **10 M** |
| 6 | 315-389 | 10,5-13 | **#4 BÉISBOL** · 170 KM/H · AROLDIS CHAPMAN · 2010 | Pitcher: elevación de rodilla, zancada, armado, suelta · **11 M** |
| 7 | 390-464 | 13-15,5 | **#3 TENIS** · 263 KM/H · SAM GROTH · 2012 · CHALLENGER | Saque: lanzamiento, trofeo, contacto · **17 M** |
| 8 | 465-539 | 15,5-18 | **#2 PELOTA VASCA** · 306 KM/H · IBON ALDAZABAL · 2017 | Pelotari con cesta: armado atrás, zancada, latigazo · **20 M** |
| 9 | 540-599 | 18-20 | **EL #1 NO USA PELOTA** | Silueta tapada "?" · pulso · silencio y subida de grave |
| 10 | 600-689 | 20-23 | **#1 BÁDMINTON** · 565 KM/H · RANKIREDDY · 2023 · PRUEBA CONTROLADA | Remate en salto · **36 M** con impacto + shake · el volante cruza casi toda la regla |
| 11 | 690-749 | 23-25 | **TODOS A LA VEZ** | Las 5 marcas juntas en la regla: 10 · 11 · 17 · 20 · 36 · TÚ en 0 m |
| 12 | 750-809 | 25-27 | **3,5× MÁS QUE EL CRÍQUET** | Dos marcas resaltadas (36 vs. 10) · ficha "cálculo propio" |
| 13 | 810-869 | 27-29 | **AQUÍ EMPIEZAS A MOVERTE** | Volante clavado en 36 m · TÚ levanta el brazo (inicio de reacción) |
| 14 | 870-929 | 29-31 | **¿CUÁL TE DARÍA MÁS MIEDO?** · COMENTA UN NÚMERO | Los 5 chips #1-#5 con su silueta |
| 15 | 930-989 | 31-33 | Guinness World Records · Woods et al. 2015 · distancias: cálculo propio | Ficha de fuentes → fundido al "36" del hook (bucle) |

Cada escena de revelación (5-8): f0-5 entrada del #N · f6-26 acción del atleta (suelta en f26) · f27-54 vuelo **en cámara lenta ×4** (0,23 s reales = 0,92 s en pantalla; contador de metros en vivo) · f55-74 sello del resultado y el hueco del ranking se rellena.

## 5. Assets necesarios
**Vectoriales propios (SVG por capas, sin fotos de personas):**
- 5 rigs de deportista + 1 rig TÚ (todos genéricos, sin rostro ni parecido real; el nombre va solo como texto).
- Implementos: bola de críquet, pelota de béisbol, pelota de tenis + raqueta, pelota vasca + **cesta**, volante + raqueta de bádminton.
- Regla de metros 0-40 m (marcas cada 5 m), marcadores de distancia, anillo de reloj, luz-estímulo.
- Iconos de deporte para los chips de la escena 14.

**Sistema visual (de `visual_system.json`):** lienzo 1080×1920 · 30 fps · fondo `#0B0D10` · zona segura x 120-960, y 260-1480 · Inter Tight (Black/Bold) + JetBrains Mono Bold · acento de la serie Humano según `04_brand/`.

**Audio propio (sin música con licencia):** tic de reloj, silbido por proyectil con tono proporcional a la velocidad, "clavado" del volante, silencio de 6 frames antes del #1, impacto y subgrave en el #1. −14 LUFS ±1, pico ≤ −1 dBTP.

## 6. Animaciones necesarias
| Animación | Detalle |
|---|---|
| **Rig SVG** (12 partes: cabeza, cuello, torso, pelvis, brazo/antebrazo/mano ×2, muslo/espinilla/pie ×2 + implemento) | Pivotes fijos por articulación, solo se animan `x, y, scale, rotation` |
| **Poses clave por deporte** | 4-6 poses con holds de ≥ 4 frames; 1-2 frames de *smear* en el contacto |
| **Carrera del bowler** | Ciclo `run` del solver de marcha (suelo sin deslizamiento, sin vaivén senoidal) |
| **Timeline sincronizado a Remotion** | Timeline GSAP **pausado** controlado por `useCurrentFrame()`; nunca `requestAnimationFrame` |
| Vuelo del proyectil | Estela + desenfoque de movimiento proporcional a la velocidad; posición = distancia real × 21 px/m |
| Contador de metros en vivo | Interpolado con el reloj 0 → 0,23 s |
| Reloj de reacción | Anillo que se llena; cámara lenta ×4 con etiqueta |
| Shake, pulso, fundido de bucle | Los de la serie (componentes existentes) |

## 7. Guion visual (resumen operativo)
1. **0-2 s** El espectador ve el volante cruzar la regla en un parpadeo y el número **36 M** pegado al primer fotograma.
2. **2-8 s** Presentamos tu reloj (0,23 s), los 5 deportistas y la pregunta. El reloj de reacción es la regla del juego.
3. **8-18 s** Revelaciones de menor a mayor: cada deportista **hace el gesto de verdad** antes de soltar; la bola cruza la regla en cámara lenta ×4 y se queda clavada en su marca.
4. **18-23 s** Suspense ("no usa pelota") y clímax: el remate de bádminton casi recorre toda la regla.
5. **23-29 s** Comparación (todas las marcas juntas, 3,5×) y golpe final: **tu silueta empieza a moverse cuando el volante ya está a 36 m**.
6. **29-33 s** Pregunta para comentarios y fuentes; el último frame vuelve al "36" del primero (bucle).

## 8. Prompt para Remotion (copiar a Claude Code en el repo `viral-shorts-studio`)
```
Instala/usa las skills: remotion-best-practices (y las que enlaza), svg-character-animation y line-art-animation (solo gait.ts, motion.ts y references/motion.md + verify.md; NO uses su capture.ts, el render lo hace Remotion).

Objetivo: construir y renderizar video_007 ("36 metros antes de que reacciones") en 07_remotion/, 1080x1920, 30 fps, 990 frames exactos, fondo #0B0D10, zona segura x 120-960 / y 260-1480, fuentes Inter Tight + JetBrains Mono. Serie Humano vs. Límite.

0) Antes de escribir código: lista qué componentes ya existen en 07_remotion/src (Headline, HeroNumber, Counter, SceneFrame, Pill, SourceCard, Shake, LoopBridge, MetricBar...) y reutilízalos. Crea solo lo que falte.

1) Datos: crea 07_remotion/specs/video_007.json con los 5 récords de la tabla de la sección 1 de 10_production/briefs/video_007_spec.md. Las distancias NO se escriben a mano: se calculan en el build como velocidad_kmh / 3.6 * 0.23, redondeadas a entero (10, 11, 17, 20, 36). El orden del ranking se calcula por velocidad. El ratio 3,5 se calcula como 565/161,3. Esquema tipado; si el JSON no valida, falla antes del render.

2) Regla de metros: escala FIJA 21 px por metro (0-40 m entre x=120 y x=960). Prohibido ajustarla por escena.

3) Rigs: componente <AthleteRig sport pose-timeline /> con 12 partes SVG por capas y pivotes fijos (svgOrigin). Sin parecido a personas reales, sin rostro, silueta plana con 2 tonos + línea de acento. Poses clave y timing por deporte según la sección 4 (acción f6-26, suelta en f26 dentro de cada escena de revelación). Cada rig usa un timeline GSAP PAUSADO controlado por useCurrentFrame() (patrón de svg-character-animation); jamás requestAnimationFrame. Para el bowler usa gait({kind:'run'}) de line-art-animation/lib/gait.ts como función pura: phase = (frame/fps)/period.

4) Proyectil: posición = distancia_real_m * 21 px, vuelo en cámara lenta x4 (0,23 s reales -> 28 frames), contador de metros en vivo con el reloj 0 -> 0,23 s, estela y desenfoque proporcional a la velocidad. En la escena 1 el vuelo dura 7 frames con etiqueta TIEMPO REAL.

5) Timeline exacto (frames): E1 0-59, E2 60-119, E3 120-179, E4 180-239, E5 240-314, E6 315-389, E7 390-464, E8 465-539, E9 540-599, E10 600-689, E11 690-749, E12 750-809, E13 810-869, E14 870-929, E15 930-989. Textos exactos de la sección 4 (≤ 8 palabras por titular, mayúsculas, números con coma decimal). Etiquetas obligatorias: REACCIÓN SIMPLE · ADULTO MEDIO (E2), CHALLENGER (E7), PRUEBA CONTROLADA (E10), CÁMARA LENTA ×4 (E4-E10), TIEMPO REAL (E1), "cálculo propio" (E12 y E15).

6) Audio propio (sin música con licencia): tic de reloj, silbido con tono proporcional a la velocidad, clavado del volante, 6 frames de silencio antes del #1, impacto + subgrave en el #1. Normalizar a -14 LUFS (+-1) y pico real <= -1 dBTP.

7) Verificación obligatoria antes de entregar (no me digas que está listo sin hacerla):
 a) Renderiza stills de los frames de suelta y contacto de cada deporte y una tira de frames (cada 2 frames) de cada rig: las partes deben seguir conectadas en los pivotes, sin pies deslizando ni poses congeladas.
 b) Comprueba que ningún texto sale de la zona segura.
 c) Duración = 990 frames; frame 0 no negro y ya muestra "36"; último frame encaja con el primero (bucle).
 d) Audio: LUFS y pico.
 e) Entrégame: video_007.mp4, las tiras de frames de los 5 rigs y el resumen con cada número y su fila de fuente.
No inventes ningún dato: si falta algo, para y pregúntame.
```

## 9. QC (pendiente de producir)
- [ ] 1080×1920 · 30 fps · 990 frames · bucle · 0 frames fuera de la zona segura
- [ ] Audio propio: −14 LUFS ±1 · pico ≤ −1 dBTP
- [ ] ≤ 8 palabras por titular · un dato por escena · cambio visual ≤ 2 s
- [ ] Rigs: tiras de fotogramas revisadas (pivotes conectados, sin deslizamiento de pies)
- [ ] Sin fotos ni parecidos reales · nombres solo como texto
- [ ] Etiquetas de contexto presentes (REACCIÓN SIMPLE, CHALLENGER, PRUEBA CONTROLADA, CÁMARA LENTA ×4, cálculo propio)
- [ ] **Segunda persona verifica los 5 récords y el dato de Woods 2015** (ver §10)
- [ ] Prueba del profesional · registrar los 5 récords y Woods 2015 en `studies_database` y el vídeo en `backlog.csv`

## 10. Puntos a verificar antes de publicar (los he encontrado yo; no los doy por cerrados)
1. **Bádminton:** el 565 km/h es de una prueba controlada (Guinness). En competición las cifras citadas son menores (417 km/h en Guinness "en competición" según una fuente secundaria; 500 km/h del mismo jugador en el Korea Open 2023 según prensa deportiva). Por eso la etiqueta PRUEBA CONTROLADA es obligatoria. Conviene confirmar la categoría exacta en la página de Guinness.
2. **Tenis:** Groth 263 km/h en un Challenger; la ATP no lo reconoce como récord de gira. Etiqueta CHALLENGER.
3. **Críquet:** el ICC ha dicho que no hay uniformidad entre radares para designar un registro "oficial"; el 161,3 km/h es el récord Guinness por medición electrónica.
4. **Pelota vasca:** la cifra vigente en Guinness es 305,77 km/h (Aldazabal, 2017). Existe otra cifra antigua (c. 302 km/h, Areitio, 1979): no se mezclan.
5. **Reacción de 0,23 s:** es reacción **simple** de adultos 18-65 en laboratorio. No se afirma que nadie pueda devolver estos golpes; el vídeo no usa esa frase.
6. El vídeo no debe decir "el deporte más rápido del mundo": solo "de estos 5" (el golf, por ejemplo, tiene registros de bola más rápidos que la pelota vasca según otras fuentes y no está en el ranking).

## 11. Metadatos
**Título:** 36 metros antes de que reacciones 🏸⏱️
**Descripción:**
Tu cerebro tarda unos 0,23 s en empezar a reaccionar a un estímulo (media de adultos de 18 a 65 años, reacción simple). En ese tiempo, el récord de cada deporte recorre: bádminton 36 m · pelota vasca 20 m · tenis 17 m · béisbol 11 m · críquet 10 m.
Récords (Guinness World Records): bádminton 565 km/h (Satwiksairaj Rankireddy, 2023, prueba controlada) · pelota vasca 305,77 km/h (Ibon Aldazabal, 2017) · tenis 263 km/h (Samuel Groth, 2012, torneo Challenger) · béisbol 105,8 mph = 170,3 km/h (Aroldis Chapman, 2010) · críquet 161,3 km/h (Shoaib Akhtar, 2003). Las distancias son cálculo propio: velocidad × 0,23 s.
ℹ️ Los 5 récords no se midieron con el mismo método. En el juego real hay anticipación y entrenamiento: esto es solo una referencia de reacción simple, no una prueba de nadie.
📄 Fuentes: Woods DL et al., Frontiers in Human Neuroscience, 2015: https://pmc.ncbi.nlm.nih.gov/articles/PMC4374455 · Guinness World Records: https://www.guinnessworldrecords.com/world-records/92507-fastest-badminton-hit-male · https://www.guinnessworldrecords.com/world-records/111467-fastest-jai-alai-pelota-throw · https://www.guinnessworldrecords.com/world-records/fastest-serve-of-a-tennis-ball-(male) · https://www.guinnessworldrecords.com/world-records/fastest-baseball-pitch-(male) · https://www.guinnessworldrecords.com/world-records/fastest-bowl-of-a-cricket-ball
**Hashtags:** #deporte #badminton #tenis #beisbol #pelota #records #cuerpohumano #shorts
**Comentario fijado:** ¿Cuál te daría más miedo? Comenta el número del ranking 👇
