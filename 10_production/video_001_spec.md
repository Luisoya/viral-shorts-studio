# VIDEO 001 — ESPECIFICACIÓN DE PRODUCCIÓN

> **6 dispositivos, la misma noche: ¿cuál mide mejor tu pulso?**
> Serie: *¿Tu reloj te miente?* · Formato: RANKING (cuenta atrás del 6 al 1) · Estudio: Miller et al., *Sensors* 2022 (`STU-0003`)
> Estado: v1.0 · Storyboard aprobado el 5 dic 2026 · Este documento **no cambia ni un texto ni un dato** del storyboard.

---

## 0. Antes de producir

### 0.1 Requisitos que bloquean la producción
- [ ] Las filas de FC de `STU-0003` están en estado `verificado` en `studies_database_v1.csv`.
- [ ] Confirmado en el PDF que la FC del Garmin Forerunner 245 se midió **durante el sueño**.
- [ ] Confirmado que los valores "±" son límites de acuerdo al 95%.

### 0.2 Incidencia factual (corregida en esta especificación)
El storyboard describía las siluetas como "4 relojes, 1 anillo, 1 pulsera". **Somfit no es un reloj: es un parche de sueño que se lleva en la frente.** Esta especificación usa la silueta correcta: **3 relojes, 1 anillo, 1 pulsera y 1 parche frontal**. Ningún texto en pantalla cambia.
⚠️ El título principal ("6 relojes…") tiene el mismo error. Está pendiente de aprobar el cambio a "6 dispositivos…".

---

## 1. Parámetros técnicos

| Parámetro | Valor |
|---|---|
| Resolución | 1080 × 1920 px (9:16) |
| Frecuencia de imagen | 30 fps |
| Duración | **38,0 s = 1140 frames** |
| Escenas | 19 × 2,0 s (60 frames cada una) |
| Inicio de la escena *n* | frame `(n − 1) × 60` |
| Tempo musical | 120 BPM → 1 pulso = 15 frames · cada escena dura 4 pulsos |
| Exportación | H.264 · 1080×1920 · 30 fps · 16-20 Mbps · AAC 320 kbps 48 kHz |
| Sonoridad final | −14 LUFS integrados · pico real ≤ −1 dBTP |

### 1.1 Zonas seguras y rejilla
Coordenadas en píxeles, con el origen arriba a la izquierda. Todas las posiciones indican el **centro** del elemento.

| Zona | Rango | Uso |
|---|---|---|
| Reservada arriba (interfaz de la plataforma) | y 0-240 | Vacía |
| Reservada abajo (pie de vídeo y usuario) | y 1500-1920 | Vacía |
| Reservada a la derecha (iconos) | x 960-1080, y 900-1500 | Sin texto |
| **Área útil** | x 120-960 · y 260-1480 | Todo el contenido |
| Z1 · Titular | centro (540, 540) · ancho máx. 840 | Texto principal de la escena |
| Z2 · Dato principal | centro (540, 860) | Números grandes, iconos |
| Z3 · Gráfico | y 980-1420 | Eje, barras, siluetas |

### 1.2 Reglas globales de animación
| Regla | Especificación |
|---|---|
| Cortes entre escenas | **Corte seco en el pulso**, sin transición |
| Entrada de texto | Escala 0,85→1,00 + opacidad 0→1 en 8 frames, con resorte (damping 14, stiffness 160). Arranca en el frame 0 de la escena |
| Entrada escalonada | 4-5 frames de retardo entre elementos hermanos |
| Salida | Ninguna: el corte la sustituye |
| Barras de error | Crecen **desde el centro** (scaleX 0→1) en 14 frames, con resorte (damping 18, stiffness 120). Arrancan en el frame 6 de la escena |
| Contadores | Interpolación lineal de enteros con easing out cubic. El número se redondea en cada frame |
| Sombra de todo el texto | 0 4 16 px rgba(0,0,0,0.6) |

---

## 2. Colores

| Token | Hex | Uso |
|---|---|---|
| `bg` | `#0B0D10` | Fondo de todas las escenas |
| `panel` | `#151A21` | Ficha de fuente (escena 19) |
| `slot` | `#3A414C` | Contornos de huecos vacíos y siluetas tapadas |
| `text` | `#F5F7FA` | Texto principal |
| `muted` | `#8A93A0` | Texto secundario, nota de conflicto |
| `ecg` | `#22E28A` | Línea de ECG, eje "verdad", etiqueta ECG |
| `rank6` | `#FF3B3B` | #6 Garmin · número del hook · contador 13 |
| `rank5` | `#FF7A1A` | #5 Somfit |
| `rank4` | `#FFC21A` | #4 Oura |
| `rank3` | `#9BE15D` | #3 Polar |
| `rank2` | `#4ADE80` | #2 Apple Watch |
| `rank1` | `#22E28A` | #1 WHOOP (con brillo) |

> Paleta provisional de la serie Reloj. Servirá de base para `04_brand/brand_style_guide.md`.

## 3. Tipografías

Ambas son gratuitas en Google Fonts, con licencia OFL.

| Rol | Familia | Peso | Tamaño | Estilo |
|---|---|---|---|---|
| Titulares (Z1) | **Inter Tight** | Black 900 | 72 px (68 px si una palabra supera los 16 caracteres) | MAYÚSCULAS · interlineado 1,0 · tracking −1% · máx. 2 líneas |
| Números grandes | **Inter Tight** | Black 900 | 140-360 px (según la escena) | Cifras tabulares |
| Ranking (#6…#1) | **Inter Tight** | Black 900 | 160 px | Color del puesto |
| Nombre del dispositivo | **Inter Tight** | Bold 700 | 64 px | Mayúsculas |
| Unidades y datos técnicos ("lpm", "n = 53") | **JetBrains Mono** | Bold 700 | 40-56 px | Minúsculas |
| Ficha de fuente | **Inter Tight** | Medium 500 | 32-44 px | Mayúsculas y minúsculas · *Sensors* en cursiva |

---

## 4. Escena por escena

Formato de cada escena: **duración · frames globales**, seguido de los elementos (posición · tamaño · color), la animación y el audio.

### Escena 1 · Hook · 2,0 s · f 0-59
| Elemento | Posición | Especificación |
|---|---|---|
| Número "25" | (540, 760) | Inter Tight Black 360 px · `rank6` |
| Texto "TU RELOJ PUEDE FALLARTE" | (540, 1080) | Titular 72 px · `text` |
| Texto "25 PULSACIONES" | (540, 1160) | Titular 72 px · "25" en `rank6`, el resto en `text` |

**Animación:** contador 0→25 en f 0-18 (ease out). Texto visible desde f 0, con fade-in de 4 frames. Pulso de latido en el número: escala 1,00→1,06→1,00 en f 30-38 y en f 45-53.
**Audio:** latido doble en f 2 y f 32 · tics suaves del contador en f 0-18.

### Escena 2 · 2,0 s · f 60-119
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "6 DISPOSITIVOS." / "LA MISMA NOCHE." | (540, 540) | 2 líneas · 72 px |
| Fila superior: reloj redondo A · reloj redondo B · reloj cuadrado | (300, 900) · (540, 900) · (780, 900) | Siluetas de 150 px · relleno `text` |
| Fila inferior: anillo · pulsera sin pantalla · parche frontal | (300, 1120) · (540, 1120) · (780, 1120) | Siluetas de 150 px · relleno `text` |

**Animación:** las siluetas entran con un pop (escala 0→1, resorte) escalonado cada 5 frames, en el orden de la tabla, desde f 64.
**Audio:** "pop" suave en cada entrada (f 64, 69, 74, 79, 84, 89).

### Escena 3 · 2,0 s · f 120-179
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "CONTRA UN" / "ELECTROCARDIOGRAMA" | (540, 540) | 2 líneas · 68 px |
| Trazo de ECG | de x 80 a x 1000, línea base y = 1000 | Trazo de 6 px · `ecg` · 3 complejos QRS en x ≈ 300, 540, 780 |

**Animación:** el trazo se dibuja de izquierda a derecha (stroke-dashoffset) en f 120-165. Brillo en cada pico al pasar.
**Audio:** pitido de monitor en cada pico (f 130, f 145, f 160).

### Escena 4 · 2,0 s · f 180-239
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "53 PERSONAS ·" / "LABORATORIO DEL SUEÑO" | (540, 540) | 2 líneas · 72 px |
| Trazo de ECG (el de la escena 3) | igual | Opacidad 0,25 |
| Icono de cama | (540, 880) | 220 px · `text` |
| Contador "53" | (540, 1160) | Inter Tight Black 200 px · `text` |

**Animación:** cama con pop en f 180. Contador 0→53 en f 184-214.
**Audio:** tics del contador en f 184-214.

### Escena 5 · 2,0 s · f 240-299
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "DEL QUE MÁS FALLA" / "AL QUE MENOS" | (540, 520) | 2 líneas · 72 px |
| 6 huecos (rectángulos de 600×64, radio 12, contorno discontinuo de 3 px `slot`) | centro x = 620 · y = 760, 860, 960, 1060, 1160, 1260 | Vacíos |
| Etiquetas "#6" a "#1" | x = 200, a la misma altura que cada hueco | JetBrains Mono Bold 40 px · `muted` |

**Animación:** los huecos aparecen de arriba abajo, con fade + desplazamiento de 20 px a la izquierda, escalonados cada 4 frames desde f 244.
**Audio:** clic en cada hueco (f 244, 248, 252, 256, 260, 264).

---

### Plantilla común de las revelaciones (escenas 6, 8, 9, 10, 12 y 14)
| Elemento | Posición | Especificación |
|---|---|---|
| Ranking "#N" | (540, 470) | Inter Tight Black 160 px · color del puesto |
| Nombre del dispositivo | (540, 640) | Inter Tight Bold 64 px · `text` |
| Valor "±XX,X" + " lpm" | (540, 860) | Número de 140 px en el color del puesto + "lpm" en JetBrains Mono 56 px `muted` |
| Etiqueta "ECG" | (540, 990) | JetBrains Mono Bold 28 px · `ecg` |
| Eje de la verdad | línea vertical x = 540, y 1020-1340 | 4 px · `ecg` |
| Barra de error | centro (540, 1180) · alto 64 · radio 12 | Ancho = **2 × valor × 16 px** · color del puesto · opacidad 0,9 |
| Silueta del dispositivo | (540, 1400) | 120 px · `text` |

**Anchos de barra** (escala de 16 px por lpm, a cada lado del eje):

| Puesto | Dispositivo | Valor | Ancho de la barra |
|---|---|---|---|
| #6 | Garmin Forerunner 245 | ±25,0 | 800 px (x 140-940) |
| #5 | Somfit | ±12,7 | 406 px |
| #4 | Oura Ring Gen 2 | ±8,8 | 282 px |
| #3 | Polar Vantage V | ±4,4 | 141 px |
| #2 | Apple Watch S6 | ±4,0 | 128 px |
| #1 | WHOOP 3.0 | ±1,9 | 61 px |

**Animación común:** ranking + nombre en f +0; valor en f +4; el eje crece en vertical (scaleY 0→1) en f +0-10; la barra crece desde el centro en f +6-20; la silueta hace pop en f +10.

### Escena 6 · #6 · 2,0 s · f 300-359
Plantilla común con **#6 · GARMIN FORERUNNER 245 · ±25,0 lpm** · `rank6` · silueta del reloj redondo A.
**Extra:** sacudida de pantalla en f 314-324 (desplazamiento aleatorio de ±12 px que decae a 0).
**Audio:** impacto grave en f 314 + tic de revelación en f 306.

### Escena 7 · 2,0 s · f 360-419
| Elemento | Posición | Especificación |
|---|---|---|
| Ranking, nombre, eje, barra y silueta de la escena 6 | igual | Sin cambios; la barra queda completa desde f 360 |
| Texto "Y DE MEDIA TE SUMA 5" | (540, 860) | Sustituye a la línea del valor · titular 72 px · "5" en `rank6` |
| Flecha hacia arriba | (540, 1090) | 80 px · `text` |

**Animación:** el texto entra con la regla global. La flecha sube de y 1120 a y 1090 con rebote (resorte) en f 364-376 y se repite en f 390-402.
**Audio:** whoosh ascendente en f 366.

### Escena 8 · #5 · 2,0 s · f 420-479
Plantilla común con **#5 · SOMFIT · ±12,7 lpm** · `rank5` · silueta del parche frontal.
**Audio:** tic de revelación en f 426.

### Escena 9 · #4 · 2,0 s · f 480-539
Plantilla común con **#4 · OURA RING GEN 2 · ±8,8 lpm** · `rank4` · silueta del anillo.
**Audio:** tic de revelación en f 486.

### Escena 10 · #3 · 2,0 s · f 540-599
Plantilla común con **#3 · POLAR VANTAGE V · ±4,4 lpm** · `rank3` · silueta del reloj redondo B.
**Audio:** tic de revelación en f 546.

### Escena 11 · 2,0 s · f 600-659
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "QUEDAN DOS" | (540, 560) | 72 px |
| Silueta tapada izquierda | (380, 1000) | Cuadrado redondeado de 260 px · relleno `slot` · "?" en Inter Tight Black 140 px `muted` |
| Silueta tapada derecha | (700, 1000) | Igual |

**Animación:** zoom lento del grupo, escala 1,00→1,08 lineal en f 600-659.
**Audio:** empieza el riser (f 600-780).

### Escena 12 · #2 · 2,0 s · f 660-719
Plantilla común con **#2 · APPLE WATCH S6 · ±4,0 lpm** · `rank2` · silueta del reloj cuadrado.
**Audio:** tic de revelación en f 666 (el riser continúa).

### Escena 13 · 2,0 s · f 720-779
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "EL MÁS PRECISO…" | (540, 560) | 72 px |
| Hueco #1 vacío | (540, 1000) | Cuadrado de 360 px · radio 24 · contorno discontinuo de 4 px `rank1` · etiqueta "#1" (Inter Tight Black 100 px `rank1`) arriba a la izquierda, dentro del hueco |

**Animación:** el contorno del hueco palpita (opacidad 0,4↔1,0) cada 15 frames.
**Audio:** redoble en f 720-779 · el riser culmina en f 779.

### Escena 14 · #1 · 2,0 s · f 780-839
Plantilla común con **#1 · WHOOP 3.0 · ±1,9 lpm** · `rank1` · silueta de la pulsera sin pantalla.
**Cambios respecto a la plantilla:**
- Titular "…NO TIENE PANTALLA" en (540, 470), **en lugar del ranking**, a 72 px. El "#1" pasa a 100 px en (540, 340).
- La silueta de la pulsera aparece **grande** (260 px) en (540, 1000) en f 780-790 y se encoge a 120 px en (540, 1400) en f 790-800.
- La barra lleva brillo: drop-shadow 0 0 24 px `rank1`.

**Audio:** **caída de la música en f 780** + impacto y brillo en f 786.

### Escena 15 · 2,0 s · f 840-899
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "±25 VS ±1,9" | (540, 480) | Inter Tight Black 120 px · "±25" en `rank6` · "VS" en `text` · "±1,9" en `rank1` |
| Eje | línea vertical x = 620, y 720-1300 | 4 px · `ecg` |
| 6 barras apiladas | centro x = 620 · y = 760, 860, 960, 1060, 1160, 1260 (#6 arriba → #1 abajo) | Alto 48 · ancho = **2 × valor × 12 px** (Garmin 600, Somfit 305, Oura 211, Polar 106, Apple 96, WHOOP 46) · color del puesto |
| Etiquetas | x = 200, a la misma altura que cada barra | Inter Tight Bold 30 px: GARMIN · SOMFIT · OURA · POLAR · APPLE · WHOOP |

**Animación:** las 6 barras crecen a la vez en f 840-854. En f 856-866, las barras #5 a #2 bajan a opacidad 0,30 y las #6 y #1 quedan al 100%.
**Audio:** whoosh en f 840.

### Escena 16 · 2,0 s · f 900-959
| Elemento | Posición | Especificación |
|---|---|---|
| Barras de la escena 15 | igual | Todas a opacidad 0,15 |
| Número "13" | (540, 760) | Inter Tight Black 300 px · `rank6` |
| "VECES MÁS MARGEN DE ERROR" | (540, 960) | Titular 72 px · 2 líneas: "VECES MÁS MARGEN" / "DE ERROR" |

**Animación:** contador 1→13 en f 900-930 (ease out). Al llegar a 13, pulso de escala 1,00→1,08→1,00 en f 930-938.
**Audio:** tics del contador en f 900-930 + "ding" en f 930.

### Escena 17 · 2,0 s · f 960-1019
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "PULSO DURMIENDO ·" / "NO SON MODELOS ACTUALES" | (540, 560) | 2 líneas · 72 px (68 px si no cabe) |
| Icono de luna | (540, 900) | 200 px · `text` |
| Etiqueta "ESTUDIO 2022" | (540, 1120) | Píldora de 320×72 · radio 36 · borde de 2 px `muted` · JetBrains Mono Bold 36 px `muted` |

**Animación:** la luna entra con fade y una rotación de −10°→0° en f 960-972. La etiqueta, con fade en f 968.
**Audio:** tono grave suave en f 960 (la música baja 3 dB).

### Escena 18 · 2,0 s · f 1020-1079
| Elemento | Posición | Especificación |
|---|---|---|
| Titular "¿CUÁNTO FALLA EL TUYO?" | (540, 560) | 72 px |
| 6 siluetas (las mismas de la escena 2) | (300/540/780, 900) y (300/540/780, 1140) | 150 px · `text` al 60% |
| "?" sobre cada silueta | arriba a la derecha de cada una (+50, −50) | Inter Tight Black 64 px · `ecg` |

**Animación:** las siluetas aparecen todas en f 1020. Los "?" hacen pop escalonado cada 4 frames desde f 1026.
**Audio:** pluck en f 1026.

### Escena 19 · Fuente + bucle · 2,0 s · f 1080-1139
| Elemento | Posición | Especificación |
|---|---|---|
| Ficha | (540, 960) · 840×520 · radio 24 | Relleno `panel` |
| Línea 1: "Miller et al., *Sensors* 2022" | (540, 860) | Inter Tight Medium 44 px · `text` · *Sensors* en cursiva |
| Línea 2: "n = 53 · ECG" | (540, 950) | JetBrains Mono Bold 40 px · `text` |
| Separador | (540, 1010) · 600×2 | `slot` |
| Línea 3: "3 autores: grupo con apoyo de WHOOP" | (540, 1070) | Inter Tight Medium 32 px · `muted` |
| Número "25" de bucle | (540, 760) | Igual que en la escena 1 |

**Animación:** la ficha entra con fade + desplazamiento de 30 px hacia arriba en f 1080-1090. En f 1125-1139 la ficha se desvanece y el número "25" aparece a opacidad 1 en la posición de la escena 1, para que el corte al inicio del bucle sea limpio.
**Audio:** cola de la música · latido en f 1128.

---

## 5. Música y efectos

### 5.1 Música
| Parámetro | Especificación |
|---|---|
| Estilo | Electrónica minimal y oscura, con pulso constante y sin voz |
| Tempo | **120 BPM**, para alinear los cortes con el pulso |
| Duración mínima | 40 s |
| Licencia | YouTube Audio Library (YouTube) · Commercial Music Library (TikTok) · audio con licencia comercial para Reels |
| Términos de búsqueda | "dark minimal pulse", "tension tech", "data countdown", 120 BPM |
| Curva de intensidad | 0-20 s, base de bombo + sintetizador grave · 20-26 s, subida (riser) · **26,0 s (f 780), caída** · 28-36 s, se mantiene · 36-38 s, cola |
| Nivel en mezcla | −12 dB respecto a los efectos de sonido; baja 3 dB más en las escenas 17-19 |

### 5.2 Efectos de sonido (frames globales)
| Efecto | Frames |
|---|---|
| Latido doble | 2 · 32 · 1128 |
| Tic de contador | 0-18 · 184-214 · 900-930 |
| Pop | 64 · 69 · 74 · 79 · 84 · 89 · 1026 |
| Pitido de ECG | 130 · 145 · 160 |
| Clic de hueco | 244 · 248 · 252 · 256 · 260 · 264 |
| Tic de revelación | 306 · 426 · 486 · 546 · 666 |
| Impacto grave | 314 · 786 |
| Whoosh | 366 · 840 |
| Riser | 600-780 |
| Redoble | 720-779 |
| Brillo | 786 |
| Ding | 930 |
| Tono grave | 960 |

---

## 6. Assets necesarios

| Archivo | Tipo | Especificación | Origen |
|---|---|---|---|
| `InterTight-Black/Bold/Medium` | Fuente | OFL | Google Fonts |
| `JetBrainsMono-Bold` | Fuente | OFL | Google Fonts |
| `sil_watch_round_a.svg` | SVG | Reloj deportivo redondo genérico · relleno plano | Hecho por nosotros |
| `sil_watch_round_b.svg` | SVG | Reloj redondo genérico, otra correa o bisel | Hecho por nosotros |
| `sil_watch_square.svg` | SVG | Smartwatch cuadrado genérico | Hecho por nosotros |
| `sil_ring.svg` | SVG | Anillo genérico | Hecho por nosotros |
| `sil_band_noscreen.svg` | SVG | Pulsera de tela sin pantalla | Hecho por nosotros |
| `sil_forehead_patch.svg` | SVG | Parche frontal genérico | Hecho por nosotros |
| `ecg_trace.svg` | SVG (path) | 920 px de ancho · 3 complejos QRS | Hecho por nosotros |
| `icon_bed.svg` · `icon_moon.svg` · `icon_arrow_up.svg` | SVG | Trazo o relleno uniforme | Lucide (licencia ISC) |
| `music_v001.mp3` | Audio | Ver 5.1 | Librería con licencia |
| `sfx_*.wav` (13 efectos) | Audio | Ver 5.2 | Librería con licencia comercial |

**Reglas:** **ningún logotipo ni ninguna silueta reconocible de un producto concreto**. Los nombres de los modelos aparecen solo como texto (uso nominativo).

---

## 7. Estructura en Remotion

### 7.1 Árbol de archivos
```
07_remotion/
├── package.json
├── public/video_001/
│   ├── music_v001.mp3
│   ├── sfx/…(13 .wav)
│   └── svg/…(silhouettes, ecg_trace, icons)
└── src/
    ├── Root.tsx
    ├── theme.ts                     ← colores, tipografías, escalas
    ├── components/
    │   ├── Headline.tsx             ← titular de 1-2 líneas con entrada global
    │   ├── Counter.tsx              ← contador de enteros con easing
    │   ├── EcgTrace.tsx             ← trazo SVG con dashoffset
    │   ├── TruthAxis.tsx            ← eje vertical "ECG"
    │   ├── ErrorBar.tsx             ← barra que crece desde el centro
    │   ├── Silhouette.tsx           ← SVG + pop
    │   ├── Slots.tsx                ← 6 huecos (escena 5)
    │   ├── Shake.tsx                ← sacudida de pantalla
    │   ├── RevealScene.tsx          ← plantilla común de las escenas 6/8/9/10/12/14
    │   └── SourceCard.tsx
    └── video001/
        ├── data.ts                  ← todos los textos y datos (fuente única)
        ├── sfx.ts                   ← lista de efectos con sus frames
        └── Video001.tsx             ← 19 <Sequence> + <Audio>
```

### 7.2 `theme.ts`
```ts
export const theme = {
  w: 1080, h: 1920, fps: 30,
  color: {
    bg: '#0B0D10', panel: '#151A21', slot: '#3A414C', text: '#F5F7FA', muted: '#8A93A0', ecg: '#22E28A',
    rank: {6: '#FF3B3B', 5: '#FF7A1A', 4: '#FFC21A', 3: '#9BE15D', 2: '#4ADE80', 1: '#22E28A'},
  },
  pxPerBpm: {reveal: 16, stack: 12},
  spring: {text: {damping: 14, stiffness: 160}, bar: {damping: 18, stiffness: 120}},
} as const;
```

### 7.3 `data.ts` (fuente única de textos y datos)
```ts
export const devices = [
  {rank: 6, name: 'GARMIN FORERUNNER 245', short: 'GARMIN', loa: 25.0, label: '±25,0', sil: 'sil_watch_round_a'},
  {rank: 5, name: 'SOMFIT',                short: 'SOMFIT', loa: 12.7, label: '±12,7', sil: 'sil_forehead_patch'},
  {rank: 4, name: 'OURA RING GEN 2',       short: 'OURA',   loa: 8.8,  label: '±8,8',  sil: 'sil_ring'},
  {rank: 3, name: 'POLAR VANTAGE V',       short: 'POLAR',  loa: 4.4,  label: '±4,4',  sil: 'sil_watch_round_b'},
  {rank: 2, name: 'APPLE WATCH S6',        short: 'APPLE',  loa: 4.0,  label: '±4,0',  sil: 'sil_watch_square'},
  {rank: 1, name: 'WHOOP 3.0',             short: 'WHOOP',  loa: 1.9,  label: '±1,9',  sil: 'sil_band_noscreen'},
] as const;

export const copy = {
  s1: ['TU RELOJ PUEDE FALLARTE', '25 PULSACIONES'],
  s2: ['6 DISPOSITIVOS.', 'LA MISMA NOCHE.'],
  s3: ['CONTRA UN', 'ELECTROCARDIOGRAMA'],
  s4: ['53 PERSONAS ·', 'LABORATORIO DEL SUEÑO'],
  s5: ['DEL QUE MÁS FALLA', 'AL QUE MENOS'],
  s7: ['Y DE MEDIA TE SUMA 5'],
  s11: ['QUEDAN DOS'],
  s13: ['EL MÁS PRECISO…'],
  s14: ['…NO TIENE PANTALLA'],
  s15: ['±25 VS ±1,9'],
  s16: ['VECES MÁS MARGEN', 'DE ERROR'],
  s17: ['PULSO DURMIENDO ·', 'NO SON MODELOS ACTUALES'],
  s18: ['¿CUÁNTO FALLA EL TUYO?'],
  source: {cite: 'Miller et al., Sensors 2022', meta: 'n = 53 · ECG', coi: '3 autores: grupo con apoyo de WHOOP'},
} as const;
```

### 7.4 `Root.tsx`
```tsx
import {Composition} from 'remotion';
import {Video001} from './video001/Video001';

export const RemotionRoot = () => (
  <Composition id="Video001" component={Video001}
    width={1080} height={1920} fps={30} durationInFrames={1140} />
);
```

### 7.5 `Video001.tsx`: mapa de secuencias
```tsx
const S = 60; // frames por escena
export const Video001 = () => (
  <AbsoluteFill style={{backgroundColor: theme.color.bg}}>
    <Audio src={staticFile('video_001/music_v001.mp3')} volume={musicVolume} />
    {sfx.map((e) => (
      <Sequence key={e.id} from={e.frame}><Audio src={staticFile(`video_001/sfx/${e.file}`)} /></Sequence>
    ))}
    <Sequence from={0 * S}  durationInFrames={S}><Scene01Hook /></Sequence>
    <Sequence from={1 * S}  durationInFrames={S}><Scene02Devices /></Sequence>
    <Sequence from={2 * S}  durationInFrames={S}><Scene03Ecg /></Sequence>
    <Sequence from={3 * S}  durationInFrames={S}><Scene04Lab /></Sequence>
    <Sequence from={4 * S}  durationInFrames={S}><Scene05Slots /></Sequence>
    <Sequence from={5 * S}  durationInFrames={S}><Shake from={14} to={24}><RevealScene d={devices[0]} /></Shake></Sequence>
    <Sequence from={6 * S}  durationInFrames={S}><Scene07Bias /></Sequence>
    <Sequence from={7 * S}  durationInFrames={S}><RevealScene d={devices[1]} /></Sequence>
    <Sequence from={8 * S}  durationInFrames={S}><RevealScene d={devices[2]} /></Sequence>
    <Sequence from={9 * S}  durationInFrames={S}><RevealScene d={devices[3]} /></Sequence>
    <Sequence from={10 * S} durationInFrames={S}><Scene11TwoLeft /></Sequence>
    <Sequence from={11 * S} durationInFrames={S}><RevealScene d={devices[4]} /></Sequence>
    <Sequence from={12 * S} durationInFrames={S}><Scene13EmptySlot /></Sequence>
    <Sequence from={13 * S} durationInFrames={S}><RevealScene d={devices[5]} winner /></Sequence>
    <Sequence from={14 * S} durationInFrames={S}><Scene15Stack /></Sequence>
    <Sequence from={15 * S} durationInFrames={S}><Scene16Ratio /></Sequence>
    <Sequence from={16 * S} durationInFrames={S}><Scene17Context /></Sequence>
    <Sequence from={17 * S} durationInFrames={S}><Scene18Yours /></Sequence>
    <Sequence from={18 * S} durationInFrames={S}><SourceCard loopTo25 /></Sequence>
  </AbsoluteFill>
);
```

### 7.6 Componente clave: `ErrorBar.tsx`
```tsx
export const ErrorBar: React.FC<{loa: number; color: string; y: number; cx?: number;
  pxPerBpm?: number; height?: number; delay?: number; glow?: boolean}> =
  ({loa, color, y, cx = 540, pxPerBpm = 16, height = 64, delay = 6, glow}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: theme.spring.bar});
  const width = 2 * loa * pxPerBpm;
  return (
    <div style={{position: 'absolute', left: cx - width / 2, top: y - height / 2, width, height,
      borderRadius: 12, backgroundColor: color, opacity: 0.9, transform: `scaleX(${s})`,
      transformOrigin: 'center', boxShadow: glow ? `0 0 24px ${color}` : 'none'}} />
  );
};
```

### 7.7 Reglas para Remotion
- **Ningún texto ni número escrito a mano dentro de los componentes:** todo sale de `data.ts`.
- Las fuentes se cargan con `@remotion/google-fonts` (Inter Tight y JetBrains Mono) antes del render.
- Render: `npx remotion render Video001 out/video_001.mp4 --codec=h264`.
- Control de calidad: revisar en Remotion Studio los frames 0, 314, 780, 930 y 1139.

---

## 8. Estructura para CapCut (producción manual)

### 8.1 Preparación (≈ 45 min)
1. Proyecto nuevo: **9:16, 1080×1920, 30 fps**.
2. Instala Inter Tight y JetBrains Mono en el sistema y reinicia CapCut.
3. En Figma o Canva, a 1080×1920 con fondo transparente, exporta como **PNG** las capas fijas de cada escena: siluetas, eje, huecos, ficha de fuente y las 6 barras **a su ancho final** (tabla de la sección 4), cada una como PNG independiente.
4. Importa la música y los 13 efectos de sonido.

### 8.2 Pistas
| Pista | Contenido |
|---|---|
| V1 | Fondo sólido `#0B0D10` (38 s) |
| V2 | Trazo de ECG, eje "verdad" y huecos |
| V3 | Barras de error |
| V4 | Siluetas e iconos |
| T1 | Titulares |
| T2 | Números, valores y etiquetas |
| A1 | Música |
| A2 | Efectos de sonido |

### 8.3 Montaje
1. **Marcadores** cada 2,0 s (0, 2, 4… 36) en la línea de tiempo. Cada escena ocupa exactamente un tramo entre marcadores.
2. **Texto:** escribe cada titular **copiado de `data.ts` (sección 7.3)**, sin reescribirlo. Fuente Inter Tight Black, blanco `#F5F7FA`, sombra negra al 60% con desenfoque de 16. Colócalo en las coordenadas de la sección 4. En CapCut la posición se mide desde el centro del lienzo: X = x − 540; para Y, comprueba el sentido del eje en tu versión.
3. **Entrada del texto:** animación de entrada "Zoom in" (o fotogramas clave de escala 85→100% + opacidad 0→100%) de **0,27 s** (8 frames).
4. **Barras:** fotogramas clave de **escala horizontal 0% → 100%** entre +0,2 s y +0,67 s del inicio de la escena, con el ancla en el centro y la curva "ease out".
5. **Contadores** (25, 53, 13): CapCut no tiene contador nativo. Exporta desde Figma una secuencia de PNG o una animación corta del número, o usa la plantilla de texto "número que sube" si tu versión la incluye, con la duración de la sección 4.
6. **Sacudida** (escena 6, de 10,47 a 10,80 s en tiempo global): efecto "Shake" con intensidad baja, o 4 fotogramas clave de posición de ±12 px.
7. **Trazo de ECG** (escena 3): PNG del trazo con una máscara lineal que se desplaza de izquierda a derecha entre 4,0 y 5,5 s.
8. **Audio:** coloca cada efecto en el frame de la sección 5.2 (frame ÷ 30 = segundos). Música a −12 dB, con una bajada de 3 dB desde 32,0 s.
9. **Bucle:** el último segundo de la escena 19 debe terminar con el "25" rojo en la misma posición que en la escena 1.

### 8.4 Exportación
1080p · 30 fps · bitrate "Alto" o 16-20 Mbps · H.264 · AAC.

---

## 9. Control de calidad antes de publicar

- [ ] 38,0 s exactos · 19 cortes en el pulso.
- [ ] Ningún texto distinto del de `data.ts`.
- [ ] Ningún logotipo de marca.
- [ ] La silueta de Somfit es un **parche frontal**, no un reloj.
- [ ] Modelo, "PULSO DURMIENDO", "ESTUDIO 2022" y la fuente con el conflicto de interés son visibles.
- [ ] Ningún texto entra en las zonas reservadas (sección 1.1). Revísalo con la superposición de la interfaz de TikTok y de Shorts.
- [ ] Mezcla a −14 LUFS · pico real ≤ −1 dBTP.
- [ ] Checklist de `editorial_line.md` §8 superado.
