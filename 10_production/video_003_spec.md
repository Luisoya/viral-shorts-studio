# VIDEO 003 — ESPECIFICACIÓN DE PRODUCCIÓN

> **¿Cuánto aguantarías al ritmo del récord mundial de maratón?**
> Serie: *Humano vs. Límite* · Formato: COMPARACIÓN (tú vs. élite) · Patrón de hook: **¿Cuánto aguantarías?** (`editorial_line.md` §1.4)
> Estado: v1.2 · Renderizadas las variantes A, B y C (`07_remotion/out/`) · 6 dic 2026
> Origen: post-mortem del vídeo 001 (80,2 % deslizó · ~7,5 s de media sobre 35 s · 19,8 % se quedó).

---

## 0. Qué cambia respecto al vídeo 001 (y por qué)

| Problema en el 001 | Regla nueva aplicada en el 003 |
|---|---|
| 8 s de preparación antes del primer dato (escenas 2-5) | **Un dato nuevo cada 2 s desde el segundo 0.** Cero escenas de contexto |
| Unidad abstracta ("±12,7 lpm, límites de acuerdo") | **Una unidad que el espectador siente:** su propio cuerpo corriendo 100 m, una vuelta de pista o una cinta de gimnasio |
| Dispositivos de 2018-2020 ("no son modelos actuales") | **Récord vigente y ratificado** (julio 2026). Es la noticia de la década en atletismo |
| Solo texto sobre negro y siluetas | **Un objeto real como protagonista:** la consola de una cinta de correr, dibujada por nosotros (sin licencias) |
| 35 s | **26 s + bucle** (el último frame vuelve al primero) |
| Final con ficha de fuente | **Final con pregunta que pide un comentario** + fuente pequeña |

**Voz en off: no en este vídeo.** `editorial_line.md` §0.2 solo permite narrador en Laboratorio, y el roadmap aplaza los experimentos de voz a la Fase 1. Además conviene cambiar una sola cosa a la vez: si el 003 mejora sin voz, sabremos que era el hook y la estructura. La voz se prueba después como experimento de Laboratorio (ver §10).

---

## Cambios de la v1.1 (aplicados en el primer render)

- **Corrección de dato:** la velocidad de la 2.ª mitad es **21,4 km/h** (21,449), no 21,5. La detectó el test de `derive.test.ts`.
- **Frame 0:** la consola ya muestra **21,2** desde el primer frame (sin subida desde 0,0), para que el primer fotograma tenga el dato y el bucle sea exacto. El sonido del hook son 3 bips con el botón "+" iluminado (f 0, 4 y 8) y una cinta en movimiento bajo la consola.
- **Escena 10:** se quita la píldora "récord ratificado" para no pasar de 8 palabras. La ratificación aparece en la escena 13.
- **Escena 11:** "TUS 100 M EN 17 S…" ocupa f 600-614 y después se sustituye por el contador y "VECES SEGUIDAS". Así ninguna pantalla pasa de 8 palabras.
- **Audio provisional:** música y efectos sintetizados por nosotros (`scripts/make_audio_003.py`), sin licencias. Mezcla final: −14,6 LUFS · pico −1,4 dBFS.
- **Bucle verificado:** 0,000 % de píxeles distintos entre el f 779 y el f 0.

## 1. HOOK

**Primer frame (f 0):** consola de cinta de correr que ya muestra **21,2 km/h** en dígitos LED rojos + texto **"¿CUÁNTO AGUANTARÍAS A ESTE RITMO?"** (6 palabras).

- **Audio:** los *bips* de pulsar "+" en una cinta (3 bips en el primer cuarto de segundo). Cualquiera que haya ido al gimnasio reconoce ese sonido en el primer medio segundo.
- **Bucle abierto:** no decimos de quién es el ritmo hasta el segundo 18. El espectador se queda para saberlo.
- **Autoidentificación:** la pregunta habla de **"tú"**, y en el segundo 2 ya le damos su primera prueba (100 m).

### Variantes de hook (renderizadas · v1.2)
| ID | Composición | Archivo | Primer frame | Texto | Patrón |
|---|---|---|---|---|---|
| **H3-A (recomendada)** | `Video003` | `out/video_003.mp4` | Consola 21,2 km/h | ¿CUÁNTO AGUANTARÍAS A ESTE RITMO? | ¿Cuánto aguantarías? |
| H3-B | `Video003B` | `out/video_003_B.mp4` | Cronómetro 17,0 s + calle de 100 m con un punto que corre | 100 METROS EN 17 S. ¿PUEDES? | Tú vs. élite |
| H3-C | `Video003C` | `out/video_003_C.mp4` | Consola 21,2 km/h | DOS HORAS. A ESTA VELOCIDAD. | Escala imposible |

- **Cambio en la C:** la frase original "SIN BAJAR DE AQUÍ" era falsa, porque la primera mitad fue a 20,9 km/h, por debajo de 21,2. Se cambia por "A ESTA VELOCIDAD", que es cierta para la velocidad media, con la etiqueta "ritmo medio" en pantalla.
- **Cambio en la B:** para no repetir el hook, la escena 2 muestra **"0,2 % DEL MARATÓN"** (100 ÷ 42 195), con la barra y la lupa. El resto del vídeo es igual en las tres.
- Cada variante cierra el bucle con su propio hook (0,000 % de píxeles distintos entre el f 779 y el f 0).

**Cómo usarlas:** se publica primero la A. La B y la C sirven para comparar hooks: o se publican como vídeos separados en días distintos (registrando el ID en `backlog.csv`), o se reutiliza su estructura de hook en los vídeos 004 y 005. No conviene publicar el mismo vídeo con tres hooks en el mismo canal y la misma semana, porque compiten entre sí.

---|---|---|
| **H3-A (recomendada)** | Consola 21,2 km/h | ¿CUÁNTO AGUANTARÍAS A ESTE RITMO? |
| H3-B | Cronómetro 17,0 s sobre pista | 100 METROS EN 17 S. ¿PUEDES? |
| H3-C | Consola 21,2 km/h | DOS HORAS. SIN BAJAR DE AQUÍ. |

---

## 2. HISTORIA PRINCIPAL

**Pregunta única (una línea):** *¿Hasta dónde aguantaría una persona normal el ritmo del hombre que bajó de 2 horas en maratón?*

**Arco: una escalera de la que el espectador se va cayendo.**
1. **Tensión:** un ritmo en una cinta. ¿Cuánto aguantas?
2. **Escalera:** 100 m (17 s, "fácil") → 1 vuelta de pista (1:08) → 5 km → 10 km → media maratón. Cada escalón pregunta **"¿SIGUES?"**. El espectador "abandona" mentalmente en uno de ellos y quiere ver hasta dónde llega el otro.
3. **Giro 1:** a mitad de carrera, cuando tú ya estarías fuera… **acelera**. La segunda mitad fue 88 s más rápida que la primera.
4. **Revelación:** 1:59:30. El primer humano bajo 2 horas en una competición oficial. Sabastian Sawe, Londres 2026.
5. **Giro 2 (el que se comparte):** tus 100 m en 17 s… **422 veces seguidas.**
6. **Cierre:** "¿HASTA DÓNDE LLEGAS TÚ?". Pide que comenten su escalón y vuelve en bucle a la consola.

**Ancla humana (regla 1.3.1):** tu propio cuerpo corriendo 100 m y una vuelta de pista, más la cinta del gimnasio.
**Una sola unidad:** tiempo. La velocidad solo aparece en la consola, como objeto.

---

## 3. DATOS Y FUENTES (registrar en `studies_database` antes de producir)

| ID propuesto | Dato | Valor | Fuente |
|---|---|---|---|
| REC-0001-00 | Récord mundial masculino de maratón | **1:59:30** · Sabastian Sawe (KEN) · Londres, 26-04-2026 | World Athletics, ratificación del 23-07-2026: https://worldathletics.org/news/press-releases/ratified-world-records-sawe-ehammer-charlton-mcrae-yan-duplantis-assefa |
| REC-0001-01 | Paso por 5 km | 14:14 | Crónica oficial de World Athletics, 26-04-2026: https://worldathletics.org/news/report/sawe-two-hour-assefa-world-record-london-marathon |
| REC-0001-02 | Paso por 10 km | 28:34 | Ídem |
| REC-0001-03 | Paso por la media maratón | 1:00:29 | Ídem |
| REC-0001-04 | Segunda mitad | 59:01 | Ídem |
| REC-0001-05 | Primer maratón oficial por debajo de 2 h | Sí (el 1:59:40 de Kipchoge en 2019 fue una exhibición no homologable) | Ídem |
| REC-0001-06 | Récord anterior | 2:00:35 · Kelvin Kiptum · Chicago 2023 | World Athletics, ratificación del 06-02-2024 |

**Cálculos propios** (`own_calc=sí`; fórmulas con 1:59:30 = 7170 s y 42 195 m):

| Dato en pantalla | Cálculo | Resultado | Se muestra |
|---|---|---|---|
| Velocidad media | 42,195 km ÷ (7170 s ÷ 3600) | 21,19 km/h | **21,2 km/h** |
| Velocidad en la 2.ª mitad | 21,0975 km ÷ (3541 s ÷ 3600) | 21,449 km/h | **21,4 km/h** |
| 100 m a ritmo medio | 7170 × 100 ÷ 42 195 | 16,99 s | **17 S** |
| 400 m a ritmo medio | 7170 × 400 ÷ 42 195 | 67,97 s | **1:08** |
| Diferencia entre mitades | 3629 s − 3541 s | 88 s | **88 S** |
| Tramos de 100 m | 42 195 ÷ 100 | 421,95 | **422** |

**Contexto que va en pantalla (regla 0.3):** "a su ritmo medio" en las escenas de 100 m y 400 m, porque esos tramos son cálculos y no parciales oficiales.
**Caducidad:** este contenido vale mientras el récord siga vigente. Antes de publicar, comprobar en worldathletics.org que nadie lo ha batido.

---

## 4. STORYBOARD (13 escenas × 2,0 s = 26,0 s = 780 frames a 30 fps)

| # | Tiempo | Pantalla (≤ 8 palabras) | Visual | Función |
|---|---|---|---|---|
| 1 | 0-2 s | ¿CUÁNTO AGUANTARÍAS A ESTE RITMO? | Consola de cinta: 0,0 → **21,2 km/h** · etiqueta pequeña "ritmo medio" | Hook |
| 2 | 2-4 s | **100 M · 17 S** / ¿FÁCIL? | Barra de distancia de 0 a 42,195 km: los 100 m son **una franja casi invisible** a la izquierda. Pequeño: "a su ritmo medio" | Escalón 1 + escala imposible |
| 3 | 4-6 s | **1 VUELTA DE PISTA · 1:08** | Óvalo de pista que se completa con un punto que corre | Escalón 2 |
| 4 | 6-8 s | **5 KM · 14:14** / ¿SIGUES? | Barra de distancia llena hasta 5 km · cronómetro | Escalón 3 |
| 5 | 8-10 s | **10 KM · 28:34** / ¿SIGUES? | La barra avanza · el cronómetro sigue | Escalón 4 |
| 6 | 10-12 s | **MEDIA MARATÓN · 1:00:29** / FALTA LA MITAD | Barra al 50 % · la mitad derecha vacía y palpitando | Tensión |
| 7 | 12-14 s | Y ENTONCES… **ACELERÓ** | La consola vuelve: 21,2 → **21,4 km/h** con bips | Giro 1 |
| 8 | 14-16 s | 2.ª MITAD: **59:01** / −88 S | Dos cronómetros: 1:00:29 (gris) vs 59:01 (rojo) · "−88 S" cae entre los dos | Giro 1 (prueba) |
| 9 | 16-18 s | **1:59:30** | Cronómetro grande que corre hasta 1:59:30 y **atraviesa un muro "2:00:00"**, que se rompe | Clímax |
| 10 | 18-20 s | PRIMER HUMANO BAJO 2 HORAS / SAWE · LONDRES 2026 | Línea "2:00:00" rota · píldora pequeña "récord ratificado" | Revelación |
| 11 | 20-22 s | TUS 100 M EN 17 S… / **422 VECES SEGUIDAS** | Contador 1 → 422 · mosaico de 422 franjas que llena la pantalla | Giro 2 (lo que se comparte) |
| 12 | 22-24 s | ¿HASTA DÓNDE LLEGAS TÚ? | Escalera vertical: 100 m · 400 m · 5 km · 10 km · 21 km · 42 km, con un "?" en cada peldaño | Comentario |
| 13 | 24-26 s | (fuente pequeña) → consola | Píldora "World Athletics · récord ratificado 2026" · en f 760-779 entra la consola a **21,2** igual que en el f 0 | Fuente + bucle |

**Ritmo visual:** corte seco en cada pulso (120 BPM; 1 escena = 4 pulsos) y, además, un movimiento interno a mitad de cada escena (contador, barra o rotura). Nunca pasa más de **1 s** sin cambio en pantalla.

---

## 5. ASSETS NECESARIOS

| Archivo | Tipo | Especificación | Origen |
|---|---|---|---|
| `treadmill_console.svg` | SVG | Consola genérica de cinta: panel negro mate, visor LED de 3 dígitos + decimal, botones "+" y "−", sin marca | Hecho por nosotros |
| `DSEG7Classic-Bold` | Fuente | Dígitos de 7 segmentos para el visor LED | Licencia OFL (github.com/keshikan/DSEG) |
| `track_oval.svg` | SVG | Pista de atletismo vista desde arriba, 2 calles, trazo | Hecho por nosotros |
| `wall_2h.svg` + 6 fragmentos | SVG | Bloque "2:00:00" dividido en 6 trozos para la rotura | Hecho por nosotros |
| Inter Tight (Black, Bold, Medium) + JetBrains Mono Bold | Fuentes | Las mismas del 001 (coherencia de canal) | Google Fonts · OFL |
| `music_v003.mp3` | Audio | 120 BPM, electrónica con pulso de carrera y **subida en 12 s** (el giro) | YouTube Audio Library / biblioteca con licencia |
| `sfx_treadmill_beep.wav` | Audio | Bip corto y agudo de consola (≈ 2 kHz, 60 ms) | Biblioteca con licencia o generado |
| `sfx_tick.wav` · `sfx_whoosh.wav` · `sfx_impact.wav` · `sfx_glass_break.wav` · `sfx_ding.wav` | Audio | Efectos de contador, transición, impacto, rotura y cierre | Biblioteca con licencia comercial |

**Reglas:** ninguna foto del atleta, ningún logotipo (ni de la carrera ni de marcas), ninguna imagen de la retransmisión. El nombre del atleta solo aparece como texto.

---

## 6. ANIMACIONES NECESARIAS

| Animación | Escenas | Especificación |
|---|---|---|
| **Visor LED que sube** | 1, 7 | Valor de 0,0 → 21,2 en f 0-20 (pasos de 0,1 con easing out) · un bip cada 3 frames durante la subida · "glow" rojo `0 0 18px #FF3B3B` |
| **Entrada de texto** | todas | Escala 0,85 → 1,00 + opacidad 0 → 1 en 8 frames · resorte (damping 14, stiffness 160) · igual que en el 001 |
| **Barra de distancia** | 2, 4, 5, 6 | Ancho total de 840 px = 42 195 m · se rellena con interpolación hasta el valor de cada escena en 14 frames (ease out). En la escena 2, los 100 m equivalen a 2 px: se dibuja una lupa con un zoom ×40 sobre esa franja |
| **Punto en la pista** | 3 | Recorre el óvalo (offset-path) en 40 frames y deja una estela |
| **Cronómetro** | 4-6, 8, 9 | Interpolación del tiempo en segundos, formateado H:MM:SS en cada frame (cifras tabulares) |
| **Palpitar de la mitad vacía** | 6 | Opacidad 0,3 ↔ 0,7 cada 15 frames |
| **Rotura del muro 2:00:00** | 9 | Cuando el reloj pasa de 1:59:59 a la cuenta final, los 6 fragmentos salen disparados (desplazamiento + rotación con resorte) · sacudida de pantalla de ±10 px durante 8 frames |
| **Contador 1 → 422 + mosaico** | 11 | Contador en f 0-36 (ease in-out). Mosaico de 422 franjas (rejilla de 14 × 31) que aparecen en el mismo ritmo que el contador |
| **Escalera con "?"** | 12 | 6 peldaños entran de abajo arriba, escalonados cada 3 frames · los "?" hacen pop |
| **Bucle** | 13 | La consola entra en f 760 con fade + escala 1,1 → 1,0 y queda **idéntica al f 0** en f 779 |

---

## 7. GUION VISUAL (frame a frame, 30 fps)

| Frames | Pantalla | Audio |
|---|---|---|
| 0-59 | Consola centrada en (540, 900), 760 px de ancho. Visor 0,0 → 21,2 (f 0-20). Titular en (540, 420), 2 líneas: "¿CUÁNTO AGUANTARÍAS" / "A ESTE RITMO?". "ritmo medio" en JetBrains Mono 32 px `muted` bajo el visor | Bips f 0-20 · bombo desde f 0 |
| 60-119 | "100 M · 17 S" (Inter Tight Black 140 px) en (540, 600) · "¿FÁCIL?" 72 px en (540, 760) · barra en y = 1150 · lupa sobre la franja | Tic en f 66 |
| 120-179 | "1 VUELTA DE PISTA" / "1:08" · óvalo en (540, 1100) con punto corriendo | Whoosh en f 120 |
| 180-239 | "5 KM · 14:14" · "¿SIGUES?" · barra hasta 5/42,195 | Tic en f 186 |
| 240-299 | "10 KM · 28:34" · "¿SIGUES?" · barra hasta 10/42,195 | Tic en f 246 |
| 300-359 | "MEDIA MARATÓN" / "1:00:29" · "FALTA LA MITAD" · barra al 50 %, mitad vacía palpitando | La música se reduce a bombo |
| 360-419 | "Y ENTONCES…" (f 360) → "ACELERÓ" (f 375) · consola 21,2 → 21,4 | Bips · **la música sube en f 375** |
| 420-479 | Dos cronómetros: "1:00:29" `muted` y "59:01" `#FF3B3B` · "−88 S" cae en f 436 | Impacto en f 436 |
| 480-539 | Cronómetro 1:58:00 → 1:59:30 · muro "2:00:00" detrás · rotura en f 510 · sacudida | Riser f 480-510 · rotura de cristal en f 510 |
| 540-599 | "PRIMER HUMANO" / "BAJO 2 HORAS" · "SAWE · LONDRES 2026" en 44 px · píldora "récord ratificado" | Ding en f 546 |
| 600-659 | "TUS 100 M EN 17 S…" (f 600) → "422 VECES SEGUIDAS" (f 615) · contador + mosaico | Tics acelerando f 615-651 |
| 660-719 | "¿HASTA DÓNDE LLEGAS TÚ?" · escalera de 6 peldaños | Pluck en cada peldaño |
| 720-779 | Píldora de fuente en (540, 1380) f 720-755 · consola 21,2 desde f 760, idéntica al f 0 | Bip en f 776 (enlaza con el bip del f 0) |

**Colores:** `bg #0B0D10` · `text #F5F7FA` · `muted #8A93A0` · **acento de la serie Humano: `#FF3B3B`** (rojo LED). Se usa en el visor, en los tiempos clave y en el 422. Queda pendiente de confirmar en `04_brand/`.
**Zonas seguras:** las mismas del 001 (área útil x 120-960 · y 260-1480).

---

## 8. PROMPT PARA REMOTION

```
Crea una composición Remotion "Video003" (1080×1920, 30 fps, 780 frames) en 07_remotion/src/video003/.

Fuente única de verdad: 07_remotion/specs/video_003.json con:
- record: {athlete:"SAWE", place:"LONDRES 2026", total_s:7170, distance_m:42195}
- splits: [{label:"5 KM",s:854},{label:"10 KM",s:1714},{label:"MEDIA MARATÓN",s:3629}]
- second_half_s: 3541
- copy: textos de las 13 escenas (sección 4 de video_003_spec.md), sin escribir ningún texto en los componentes.
Todos los valores derivados (21,2 km/h, 21,4 km/h, 17 s, 1:08, −88 s, 422) se CALCULAN en src/video003/derive.ts a partir del JSON y se formatean con coma decimal (es-ES). Añade un test que compruebe esos 6 valores.

Componentes nuevos (reutiliza Headline, Counter y theme de Video001):
- TreadmillConsole: SVG de consola + visor con la fuente DSEG7; prop value y animación de subida con un callback onStep para los bips.
- DistanceBar: 840 px = distance_m; prop meters; relleno con ease out en 14 frames; prop magnify para la lupa ×40 de la escena 2.
- TrackLap: óvalo con un punto que recorre la pista en 40 frames.
- RaceClock: formatea segundos a H:MM:SS con cifras tabulares; prop from/to/durationFrames.
- WallBreak: bloque "2:00:00" en 6 fragmentos que se rompen en el frame indicado, con Shake.
- Mosaic422: rejilla de 14×31 que se va revelando en sincronía con un Counter 1→422.
- Ladder: 6 peldaños con "?" escalonados.

Secuencias: 13 <Sequence> de 60 frames cada una, en el orden de la sección 4.
Audio: música (−12 dB respecto a los efectos) + efectos en los frames de la sección 7, desde src/video003/sfx.ts.
Bucle: el frame 779 debe ser visualmente idéntico al frame 0. Añade un script de QC que renderice ambos con `npx remotion still` y compare los píxeles (diferencia < 1 %).
Zonas seguras: nada fuera de x 120-960 · y 260-1480.
Render: scripts/render.sh Video003 out/video_003.mp4 (render + normalización a −14 LUFS). Variantes: Video003B y Video003C
Revisa en Remotion Studio los frames 0, 20, 375, 510, 651 y 779.
```

---

## 9. CHECKLIST ANTES DE PUBLICAR (`editorial_line.md` §8)

- [ ] Las 7 filas REC-0001 están registradas y verificadas, y el récord sigue vigente el día de publicación.
- [ ] El primer frame muestra la consola a 21,2 y el titular (no hay pantalla vacía).
- [ ] ≤ 8 palabras por pantalla · un dato por escena · ningún tramo de más de 1 s sin movimiento.
- [ ] "a su ritmo medio" visible en las escenas 2 y 3.
- [ ] Ninguna foto, logotipo ni imagen de la retransmisión.
- [ ] Mezcla a −14 LUFS · pico real ≤ −1 dBTP.
- [ ] El f 779 enlaza sin salto con el f 0.
- [ ] Prueba del profesional: ¿un entrenador de atletismo lo reenviaría sin corregirlo?

---

## 10. CÓMO SE MIDE (comparado con el 001)

| Métrica (YouTube Studio) | Vídeo 001 | Objetivo del 003 |
|---|---|---|
| "Se quedaron viendo" | 19,8 % | **≥ 35 %** (hook) |
| Duración media / duración del vídeo | ~21 % | **≥ 60 %** (historia) |
| Me gusta | 3 | Comparar por cada 1.000 visualizaciones |
| Comentarios | — | ≥ 1 por cada 200 visualizaciones (pregunta de la escena 12) |

Ventanas: 48 h (hook) y 7 días (clasificación oficial). Si "se quedaron viendo" mejora y la duración media no, el problema está en la historia (`editorial_line.md` §6.4).

**Siguiente experimento (Laboratorio, Fase 1):** misma pieza con voz en off. *Hipótesis:* "si añadimos voz en off al 003, el % que se queda subirá al menos 10 puntos frente a la versión sin voz".
