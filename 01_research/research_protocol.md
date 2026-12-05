# RESEARCH PROTOCOL

> Protocolo operativo para buscar, filtrar, extraer y transformar evidencia científica en contenido.
> Depende de: `00_strategy/positioning.md` y `00_strategy/editorial_line.md`.
> Alimenta a: `01_research/studies_database.csv` → `10_production/backlog.csv`.
> Estado: v1.0 · Diciembre 2026 · Responsable: Dirección científica.

---

## 0. Principios

1. **Ningún dato llega a un vídeo sin pasar por este protocolo.** Lo que no está en `studies_database.csv` no existe.
2. **Leemos el método antes que el abstract.** El abstract vende y el método dice la verdad.
3. **Copiamos los números, no los calculamos.** Todo número se copia de una tabla o figura con su referencia de página. Un cálculo propio se marca como tal y se documenta su fórmula.
4. **Correlación no es acuerdo.** Una r = 0,95 no significa que un dispositivo mida bien. Para validez hace falta el sesgo y los límites de acuerdo.
5. **La IA ayuda, pero no verifica.** Se pueden usar herramientas de IA para la criba y la pre-extracción, pero **cada número lo verifica una persona contra el original** antes de pasar a estado `verificado`.
6. **Registramos también lo que rechazamos.** Así un estudio no se revisa dos veces y queda constancia de por qué no se usó.

---

## 1. Estudios que aceptamos

| Tipo | Uso principal | Serie principal |
|---|---|---|
| **Revisión sistemática / metaanálisis** de validez o fiabilidad | Veredictos generales sobre una tecnología | Reloj |
| **Estudio de validez de criterio** (dispositivo frente a patrón oro) | Veredicto sobre un modelo concreto | Reloj |
| **Estudio de concordancia** (Bland-Altman, sesgo, límites de acuerdo) | Error individual frente a error medio | Reloj |
| **Estudio de fiabilidad** (test-retest, entre dispositivos) | "¿Da el mismo número dos veces?" | Reloj · Sala |
| **Estudio descriptivo de élite** (perfiles fisiológicos, demandas de competición) | Capacidades humanas, comparación élite vs. normal | Humano |
| **Análisis de tendencias de rendimiento** (evolución histórica de marcas) | Evolución de récords | Humano |
| **Registros oficiales** (federaciones, organismos de cronometraje, bases históricas reconocidas) | Récords y marcas con fecha | Humano |
| **Ensayo controlado** en entrenamiento | Contexto fisiológico (nunca para prescribir) | Humano · Sala |
| **Documento de consenso** de sociedades científicas | Definiciones, umbrales, buenas prácticas | Todas |
| **Informe técnico de laboratorio independiente** con método publicado | Complemento, nunca única fuente de un veredicto | Reloj |

### Requisitos mínimos para aceptar un estudio
- [ ] Publicado en una revista con revisión por pares (salvo registros oficiales y documentos de consenso).
- [ ] Método descrito con detalle suficiente para entender qué se midió y cómo.
- [ ] Tamaño de la muestra (n) declarado.
- [ ] En estudios de validez: **patrón oro identificado** y **modelo del dispositivo identificado**.
- [ ] Resultados numéricos disponibles (tabla o figura legible), no solo conclusiones.
- [ ] Sin retractación (comprobar en la web de la revista y en Retraction Watch).

---

## 2. Estudios que rechazamos

Cada rechazo se registra con su código en la columna `reject_reason`.

| Código | Motivo de rechazo |
|---|---|
| **R01** | Sin revisión por pares: blogs, pruebas de creadores de contenido, notas de prensa |
| **R02** | Documento técnico del fabricante como única fuente. *Excepción:* se puede usar como **afirmación del fabricante** para contrastarla con evidencia independiente (nivel X, §3) |
| **R03** | Revista depredadora o sin indexación reconocida |
| **R04** | Estudio retractado o con expresión de preocupación editorial |
| **R05** | Validez sin patrón oro o con un criterio inadecuado (p. ej., validar un reloj contra otro reloj) |
| **R06** | Solo correlación como prueba de validez, sin sesgo ni medida de error |
| **R07** | Modelo de dispositivo no identificado ("un reloj de la marca X") |
| **R08** | Resumen de congreso sin datos completos |
| **R09** | Muestra insuficiente: n < 10 en validez/fiabilidad sin otra evidencia que lo respalde |
| **R10** | Estudio en animales, in vitro o simulación sin validación en humanos |
| **R11** | Resultados ilegibles o no extraíbles (sin tablas, figuras sin escala) |
| **R12** | Dispositivo descatalogado hace > 5 años sin interés histórico ni sucesor comparable |
| **R13** | Tema fuera de línea editorial (salud clínica, nutrición, suplementación, enfermedad) |
| **R14** | Duplicado: el mismo estudio ya está en la base |

**Preprints:** se aceptan con la marca `preprint=sí`, nivel E como máximo. **Nunca son la única fuente de un veredicto** en la serie Reloj.

**Financiación del fabricante:** no es motivo de rechazo, pero se marca `funding_conflict=sí`, resta 1 punto en la calidad (§3.3) y exige un estudio independiente concordante para emitir un veredicto positivo.

---

## 3. Jerarquía de calidad de la evidencia

### 3.1 Niveles

| Nivel | Tipo de evidencia | ¿Puede sostener un vídeo solo? |
|---|---|---|
| **A** | Revisión sistemática o metaanálisis · Registro oficial (para datos de récord) | Sí |
| **B** | Validez/concordancia con patrón oro, n ≥ 20, condiciones de uso real, método completo | Sí |
| **C** | Validez con n 10-19, o solo en laboratorio/reposo · Estudio de fiabilidad · Estudio descriptivo de élite | Sí en Humano y Sala · En Reloj solo con otro C concordante |
| **D** | Ensayo o estudio observacional indirectamente relacionado · Documento de consenso | Solo como contexto |
| **E** | Preprint · Informe técnico de laboratorio independiente | Solo como contexto o con un A/B concordante |
| **X** | Afirmación del fabricante | Nunca como evidencia: solo como "lo que dicen" frente a "lo que mide" |

### 3.2 Requisito mínimo por serie

| Serie | Evidencia mínima para producir |
|---|---|
| Humano vs. Límite | 1 fuente A, B o C |
| Tu reloj te miente | 1 fuente A o B, o 2 fuentes C concordantes |
| Datos de sala | Datos propios verificados + 1 fuente C o superior que dé contexto |

### 3.3 Puntuación de calidad (1-5)

Se parte de 5 y se resta por cada punto débil (mínimo 1):

| Resta | Criterio |
|---|---|
| −1 | Financiación o autoría del fabricante (`funding_conflict=sí`) |
| −1 | Muestra pequeña para el tipo de estudio (n < 20 en validez) |
| −1 | Solo condiciones de laboratorio o reposo cuando el uso real es en movimiento |
| −1 | Patrón oro discutible o poco apropiado para la variable |
| −1 | Población muy específica que no se puede generalizar (p. ej., solo hombres jóvenes entrenados) y el vídeo lo omitiría |
| −1 | Estadística incompleta (falta sesgo o límites de acuerdo, o solo se dan medias) |

**Uso:** con calidad ≤ 2 no se emite un veredicto. Con calidad 3 se puede producir indicando la limitación en pantalla. Con calidad ≥ 4, producción normal.

---

## 4. Variables prioritarias

### 4.1 Prioridad por interés de audiencia y volumen de evidencia

**Prioridad 1: uso diario masivo (empezar aquí)**
| Variable | Patrón oro habitual | Serie |
|---|---|---|
| Frecuencia cardíaca (en reposo y en ejercicio) | ECG / banda de pecho validada | Reloj |
| VO2max estimado | Analizador de gases en prueba incremental | Reloj · Humano |
| HRV | ECG (intervalos RR) | Reloj |
| Sueño (duración, fases) | Polisomnografía | Reloj |
| Gasto energético / calorías | Calorimetría indirecta / agua doblemente marcada | Reloj |
| Distancia y velocidad GPS | Distancia medida, células fotoeléctricas, radar/láser | Reloj |
| Potencia en ciclismo | Ergómetro de laboratorio calibrado / potenciómetro de referencia | Reloj · Humano |

**Prioridad 2: deportista entusiasta**
| Variable | Patrón oro habitual | Serie |
|---|---|---|
| Velocidad de la barra (VBT) | Captura de movimiento 3D / transductor lineal de referencia | Reloj · Sala |
| Altura de salto | Plataforma de fuerza | Reloj · Sala |
| Potencia en carrera | No hay patrón oro único (coste metabólico, plataformas de fuerza) → **riesgo de interpretación, extremar el cuidado** | Reloj |
| Lactato | Analizador de laboratorio | Reloj · Humano |
| Puntuaciones de recuperación o preparación (algoritmos propietarios) | No hay patrón oro → se analiza el comportamiento de sus componentes | Reloj |
| Carga de entrenamiento | Depende del modelo → solo con documentos de consenso | Humano · Sala |
| SpO2 | Gasometría / pulsioxímetro clínico | Reloj |

**Prioridad 3: nicho profesional**
| Variable | Patrón oro habitual | Serie |
|---|---|---|
| Dinámica de carrera (tiempo de contacto, oscilación, zancada) | Plataformas de fuerza, captura de movimiento | Reloj |
| Métricas de remo (ritmo, potencia, fuerza en el remo) | Instrumentación de referencia | Reloj · Humano |
| Temperatura corporal central | Sonda o cápsula ingerible | Reloj · Humano |
| Aceleraciones e impactos en deportes de equipo | Captura de movimiento / acelerometría de referencia | Reloj |

### 4.2 Variables de Humano vs. Límite
Potencia máxima y sostenida · velocidad máxima y media · VO2max de élite · umbrales · economía de carrera · fuerza máxima · tiempo de reacción · tolerancia a calor, frío y altitud · evolución de marcas por época · diferencias entre deportes.

### 4.3 Variables para los datos de sala
Velocidad media propulsiva · pérdida de velocidad intra-serie · perfil carga-velocidad · 1RM estimado frente a real · variabilidad entre días · percepción del esfuerzo frente a velocidad medida.

---

## 5. Dispositivos prioritarios

### 5.1 Prioridad 1: consumo masivo (máxima audiencia)
| Categoría | Marcas / modelos |
|---|---|
| Relojes deportivos y smartwatches | Garmin · Apple Watch · Polar · Coros · Suunto · Samsung Galaxy Watch · Google/Fitbit |
| Pulseras y anillos de recuperación | Whoop · Oura |
| Bandas de pecho (también usadas como referencia) | Polar H10 · Garmin HRM-Pro |

### 5.2 Prioridad 2: deportista entusiasta
| Categoría | Marcas / modelos |
|---|---|
| Potencia en carrera | Stryd |
| Brazaletes ópticos | Polar Verity Sense |
| Potenciómetros de ciclismo | Marcas principales de potenciómetro de pedal, biela y buje |
| VBT y encoders | GymAware · Vitruve · T-Force · otros encoders lineales · apps de vídeo y sensores inerciales |
| Lactato portátil | Lactate Pro · Lactate Scout |
| Remo | Concept2 (monitor PM) · NK SpeedCoach |

### 5.3 Prioridad 3: profesional
| Categoría | Marcas / modelos |
|---|---|
| GPS de deportes de equipo | Catapult · STATSports · Polar Team Pro |
| Remo instrumentado | Peach |
| Dinámica de carrera | RunScribe · otros pods de pie |
| Análisis de rendimiento | Firstbeat (algoritmos usados por terceros) |

### 5.4 Reglas
- **Modelo concreto y generación** siempre. "Garmin" no es un dispositivo; "Garmin [modelo], [año]" sí.
- Si un estudio usa un modelo antiguo, se marca `model_status=antiguo` y en el vídeo se dice explícitamente.
- Cuando sale un modelo nuevo, las filas de su predecesor **no se borran**: se marcan como antiguas y se busca evidencia del nuevo.
- El instrumento de medida usado en *Datos de sala* debe tener su propia ficha de evidencia en la base (coherencia con la serie Reloj).

---

## 6. Cómo extraer los datos importantes

### 6.1 Flujo de trabajo

```
BÚSQUEDA → CRIBA (2 min) → ELEGIBILIDAD (10 min) → EXTRACCIÓN (20-30 min) → VERIFICACIÓN (10 min) → LISTO PARA VÍDEO
```

| Paso | Qué se hace | Estado en la base |
|---|---|---|
| **1. Búsqueda** | Búsqueda por variable o dispositivo en PubMed, Google Scholar, SPORTDiscus y las listas de referencias de las revisiones | — |
| **2. Criba** | Título + abstract: ¿variable prioritaria? ¿dispositivo prioritario? ¿tipo aceptado? | `criba` |
| **3. Elegibilidad** | Revisión del método con los requisitos mínimos (§1) y los motivos de rechazo (§2) | `aceptado` / `rechazado` |
| **4. Extracción** | Rellenar todos los campos obligatorios (§10) | `extraido` |
| **5. Verificación** | Una segunda revisión comprueba cada número contra la tabla o figura original | `verificado` |
| **6. Uso** | Se generan ángulos de vídeo (§8-9) | `en_uso` → `agotado` |

### 6.2 Plantillas de búsqueda
```
("[dispositivo]" OR "[marca]" OR "wrist-worn" OR "wearable") AND ("[variable]") AND (validity OR accuracy OR agreement OR reliability)
```
```
("[variable]") AND (elite OR world-class OR olympic) AND (athletes) AND (physiological profile OR characteristics)
```
```
("[prueba/disciplina]") AND (performance trends OR world records OR historical progression)
```

### 6.3 Trabajo por sprints temáticos
Se trabaja **por variable, no por estudio suelto**: una semana = una variable (p. ej., "frecuencia cardíaca óptica en ejercicio").
- Primero se buscan revisiones sistemáticas (nivel A), que dan el mapa y las referencias.
- Después, los estudios primarios más recientes de los dispositivos de prioridad 1.
- **Objetivo de ritmo:** 15-25 estudios extraídos y verificados por semana en las fases 0-2.

### 6.4 Qué extraer siempre

**Ficha del estudio:** referencia, DOI, año, revista, tipo, financiación.
**Población:** n, sexo, edad, nivel deportivo.
**Dispositivo:** marca, modelo, firmware/versión si consta, colocación.
**Criterio:** patrón oro exacto.
**Protocolo:** condición (reposo, carrera continua, intervalos, fuerza, sueño…), entorno (laboratorio o campo).
**Resultados**, por dispositivo × variable × condición:

| Estadístico | Qué dice | Traducción humana | Referencia habitual de interpretación* |
|---|---|---|---|
| **Sesgo** (diferencia media) | Error sistemático: suma o resta de media | "Te suma X [unidad] de media" | Comparar con el cambio mínimo relevante de la variable |
| **Límites de acuerdo (95%)** | Rango de error en una persona concreta | "En una persona puede fallar entre −a y +b" | Amplios = poco fiable para el individuo aunque la media sea buena |
| **MAPE** | Error porcentual medio absoluto | "Se equivoca X de cada 100" | ≤ 5% muy bueno; ≤ 10% aceptable para muchos wearables |
| **ICC** | Fiabilidad o acuerdo | "Da el mismo número X veces de cada 10" (aproximación) | < 0,5 pobre · 0,5-0,75 moderado · 0,75-0,9 bueno · > 0,9 excelente |
| **CV / TEM** | Variabilidad o error típico | "Su número puede bailar ± X%" | CV < 10% suele considerarse aceptable |
| **r** (correlación) | Relación lineal, **no acuerdo** | No se usa sola en pantalla | No sirve para juzgar validez |

\* Son convenciones habituales en la literatura, no leyes. Si el estudio usa otro umbral, se registra el del estudio.

### 6.5 Reglas de extracción
- **Una fila por dispositivo × variable × condición.** Un estudio con 4 relojes en 3 condiciones genera 12 filas con el mismo `study_id`.
- Se copia el número **exactamente como aparece**, con su unidad y la referencia de tabla, figura y página (`source_ref`).
- Si el dato solo está en una figura, se extrae aproximado y se marca `approx=sí`.
- Cálculos propios (p. ej., convertir el sesgo en % de la media): se marcan `own_calc=sí` y la fórmula va en `notes`.
- Las **limitaciones que declaran los propios autores** se registran siempre.
- El campo `key_finding_raw` recoge el hallazgo en lenguaje técnico. El campo `key_finding_human` lo recoge en **≤ 15 palabras** y lenguaje de calle.

---

## 7. Cómo detectar hallazgos sorprendentes

### 7.1 Los 8 tipos de sorpresa
Cada hallazgo puede tener uno o varios. Se registran en `surprise_type`.

| Código | Tipo | Señal en los datos |
|---|---|---|
| **S1** | **Contradice la creencia** | El resultado va contra lo que el usuario medio cree o lo que dice el marketing |
| **S2** | **La media engaña** | Sesgo pequeño pero límites de acuerdo amplios: bien de media, mal para ti |
| **S3** | **Falla según la condición** | Funciona en reposo y falla en intervalos, fuerza, frío, ciertos tonos de piel, etc. |
| **S4** | **Inversión del ranking** | El dispositivo barato o menos conocido supera al caro o famoso |
| **S5** | **Magnitud extrema** | La diferencia supera con mucho el cambio que el usuario intenta detectar |
| **S6** | **Multiplicador humano** | La élite supera a una persona normal en ×2 o más en algo intuitivo |
| **S7** | **Tendencia inesperada** | La evolución en el tiempo se estanca, se invierte o da un salto brusco |
| **S8** | **Fabricante vs. evidencia** | La afirmación del fabricante (nivel X) no coincide con la evidencia independiente |

### 7.2 Puntuación de sorpresa (0-5)

| Puntos | Pregunta |
|---|---|
| +1 | ¿Lo contarías en una cena sin explicar estadística? |
| +1 | ¿Contradice lo que la mayoría cree o lo que dice la marca? |
| +1 | ¿Afecta a algo que el espectador mira o hace cada semana? |
| +1 | ¿La diferencia se puede *ver* en un gráfico en menos de 2 s? |
| +1 | ¿Genera una pregunta inmediata ("¿y el mío?", "¿y yo?")? |

**Uso:** ≥ 4 = prioridad alta en el backlog · 3 = producible · ≤ 2 = solo como contexto o como parte de otro vídeo.

### 7.3 Protección contra la falsa sorpresa
- Una diferencia **dentro del error de medición** no es un hallazgo.
- Si el intervalo de confianza incluye el cero o un efecto trivial, no se presenta como diferencia.
- Un único estudio con calidad ≤ 2 no genera sorpresa: genera una pregunta para buscar más evidencia.
- **Si para que sea sorprendente hay que omitir contexto, no es sorprendente: es engañoso.**

---

## 8. Cómo transformar un estudio en un vídeo

### 8.1 Cadena de transformación

```
HALLAZGO VERIFICADO
↓
PREGUNTA (1 línea, en boca del espectador)
↓
SERIE (Humano / Reloj / Sala)
↓
FORMATO (matriz de editorial_line.md §5.1)
↓
PATRÓN DE HOOK (editorial_line.md, sección de la serie)
↓
ANCLA VISUAL (qué se ve en el primer fotograma)
↓
SECUENCIA DE DATOS (1 dato por escena, ≤ 8 palabras)
↓
CONTEXTO OBLIGATORIO (modelo, año, condición, n)
↓
FINAL (veredicto / comparación / sorpresa)
↓
FUENTE EN PANTALLA
```

### 8.2 Traducción del estadístico a lo visual

| Lo que dice el estudio | Cómo se cuenta | Visual recomendado |
|---|---|---|
| Sesgo sistemático | "Te suma / te resta" | Dos barras: dispositivo vs. patrón oro |
| Límites de acuerdo amplios | "Para ti puede fallar hasta…" | Nube de puntos o abanico de error alrededor de la línea real |
| MAPE | "Falla X de cada 100" | 100 iconos con X destacados |
| Error según la condición | "Bien aquí, mal aquí" | Escenas partidas por condición, con el error creciendo |
| Ranking de dispositivos | "Solo uno acierta" | Barras ordenadas / eliminación progresiva |
| Evolución temporal | "Así ha cambiado" | Línea animada que se dibuja en tiempo real |
| Élite vs. normal | "Él: X. Tú: Y." | Escala proporcional con objeto o persona de referencia |

### 8.3 Contexto mínimo en pantalla por serie
- **Reloj:** modelo · año del estudio · condición · patrón oro.
- **Humano:** año del dato · tipo de deportista · unidad.
- **Sala:** n · instrumento de medida · "datos reales".

---

## 9. Cómo convertir un estudio en 5 vídeos diferentes

### 9.1 Método de las 5 lentes
Cada lente responde una pregunta distinta sobre el mismo estudio. **Cada vídeo debe sostenerse solo**, sin haber visto los otros.

| Lente | Pregunta que responde | Tipo de sorpresa típico | Serie habitual | Formato habitual |
|---|---|---|---|---|
| **1 · Veredicto** | ¿Mide bien o no? | S1 · S8 | Reloj | VALIDACIÓN |
| **2 · Condición** | ¿Cuándo falla? | S3 | Reloj | COMPARACIÓN |
| **3 · Ranking** | ¿Cuál acierta más? (si hay varios dispositivos o condiciones) | S4 | Reloj | RANKING / ELIMINACIÓN |
| **4 · La media engaña** | ¿Y para mí, en concreto? | S2 · S5 | Reloj | COMPARACIÓN / VALIDACIÓN |
| **5 · Puente** | ¿Qué significa en el mundo real? / ¿Lo vemos en nuestros datos? / ¿Qué dice de la élite? | S5 · S6 | Humano o Sala | EVOLUCIÓN / SERIE A SERIE / COMPARACIÓN |

La lente 5 es la que saca un estudio de su serie natural. Lleva un hallazgo de *Reloj* a *Humano vs. Límite* (traducción a escala humana) o a *Datos de sala* (replicación con datos propios).

### 9.2 Ficha de trabajo por estudio
Se rellena al pasar a `en_uso`. Se guarda en `08_series/[serie]/angles/[study_id].md`.

```
STUDY_ID:
HALLAZGO PRINCIPAL (≤ 15 palabras):

LENTE 1 · VEREDICTO
  Pregunta:
  Filas de la base usadas:
  Sorpresa (tipo + puntuación):
  ¿Viable? sí / no + motivo

LENTE 2 · CONDICIÓN
  ...

LENTE 3 · RANKING
  ...

LENTE 4 · LA MEDIA ENGAÑA
  ...

LENTE 5 · PUENTE
  Destino: Humano / Sala
  ...
```

### 9.3 Reglas
1. **No se fuerzan las 5 lentes.** Un estudio da tantos vídeos como hallazgos distintos tenga con sorpresa ≥ 3. Lo habitual es entre 2 y 5.
2. **Cada lente tiene una pregunta, un hook y un primer fotograma distintos.** Si dos lentes acaban siendo el mismo vídeo, se fusionan.
3. **Máximo 2 vídeos del mismo estudio al mes**, separados al menos 10 días.
4. **Cada vídeo repite el contexto mínimo** (§8.3): nunca se da por hecho que el espectador vio el anterior.
5. Las lentes 1 y 4 de un mismo estudio **no pueden contradecirse en el tono**. Si la media es buena pero el error individual es malo, ambos vídeos lo reflejan.
6. Al agotar las lentes viables, el estudio pasa a estado `agotado`.

---

## 10. Registro en `studies_database.csv`

### 10.1 Formato del archivo
- Codificación **UTF-8**, separador **coma**, decimal con **punto**, sin separador de miles.
- Texto con comas, entre comillas dobles.
- Varios valores en una celda, separados con **punto y coma** (`S2;S3`).
- **Una fila por dispositivo × variable × condición.** Las filas del mismo estudio comparten `study_id`.
- Los estudios rechazados también se registran (una sola fila, con `status=rechazado` y `reject_reason`).
- Campos vacíos: se dejan vacíos, nunca con "N/A" ni "-".

### 10.2 Diccionario de columnas

| # | Columna | Tipo | Obligatoria | Valores / formato |
|---|---|---|---|---|
| 1 | `row_id` | texto | Sí | `STU-0001-01` |
| 2 | `study_id` | texto | Sí | `STU-0001` |
| 3 | `status` | lista | Sí | `criba` · `aceptado` · `rechazado` · `extraido` · `verificado` · `en_uso` · `agotado` |
| 4 | `reject_reason` | lista | Si `rechazado` | `R01`…`R14` |
| 5 | `date_added` | fecha | Sí | `AAAA-MM-DD` |
| 6 | `extracted_by` | texto | Sí | iniciales |
| 7 | `verified_by` | texto | Para `verificado` | iniciales (≠ `extracted_by` siempre que sea posible) |
| 8 | `title` | texto | Sí | título original |
| 9 | `authors_short` | texto | Sí | `Apellido et al.` |
| 10 | `year` | entero | Sí | `AAAA` |
| 11 | `journal` | texto | Sí | |
| 12 | `doi` | texto | Sí* | `10.xxxx/xxxxx` (*o `url` si no hay DOI) |
| 13 | `url` | texto | No | |
| 14 | `study_type` | lista | Sí | `revision_sistematica` · `metaanalisis` · `validez` · `concordancia` · `fiabilidad` · `descriptivo_elite` · `tendencias` · `registro_oficial` · `ensayo` · `consenso` · `informe_tecnico` · `afirmacion_fabricante` |
| 15 | `evidence_level` | lista | Sí | `A` · `B` · `C` · `D` · `E` · `X` |
| 16 | `quality_score` | entero | Sí | `1`-`5` |
| 17 | `preprint` | sí/no | Sí | |
| 18 | `funding_conflict` | sí/no | Sí | |
| 19 | `sample_n` | entero | Sí | |
| 20 | `population` | texto | Sí | p. ej., `corredores recreativos` |
| 21 | `sex` | lista | Sí | `M` · `F` · `mixto` · `no_consta` |
| 22 | `level` | lista | Sí | `sedentario` · `recreativo` · `entrenado` · `elite` · `mixto` |
| 23 | `variable` | lista | Sí | `fc` · `vo2max` · `hrv` · `sueno` · `gasto_energetico` · `distancia_gps` · `velocidad_gps` · `potencia_ciclismo` · `potencia_carrera` · `velocidad_barra` · `altura_salto` · `lactato` · `spo2` · `recuperacion` · `carga` · `dinamica_carrera` · `remo` · `temperatura` · `rendimiento_marca` · `otra` |
| 24 | `device_brand` | texto | Si aplica | |
| 25 | `device_model` | texto | Si aplica | modelo exacto |
| 26 | `firmware` | texto | No | |
| 27 | `model_status` | lista | Si aplica | `actual` · `antiguo` · `descatalogado` |
| 28 | `criterion` | texto | En validez | patrón oro exacto |
| 29 | `condition` | lista | Sí | `reposo` · `carrera_continua` · `intervalos` · `ciclismo` · `fuerza` · `sueno` · `deporte_equipo` · `remo` · `competicion` · `vida_diaria` · `otra` |
| 30 | `setting` | lista | Sí | `laboratorio` · `campo` · `mixto` |
| 31 | `unit` | texto | Sí | unidad de los estadísticos |
| 32 | `bias` | número | Si consta | sesgo (con signo) |
| 33 | `loa_low` | número | Si consta | límite de acuerdo inferior |
| 34 | `loa_high` | número | Si consta | límite de acuerdo superior |
| 35 | `mape` | número | Si consta | % |
| 36 | `icc` | número | Si consta | 0-1 |
| 37 | `cv` | número | Si consta | % |
| 38 | `r` | número | Si consta | solo como dato complementario |
| 39 | `other_stats` | texto | No | otros estadísticos con su nombre |
| 40 | `approx` | sí/no | Sí | el valor se ha extraído de una figura |
| 41 | `own_calc` | sí/no | Sí | hay cálculo propio (fórmula en `notes`) |
| 42 | `source_ref` | texto | Sí | `Tabla 2, p. 5` |
| 43 | `key_finding_raw` | texto | Sí | hallazgo en lenguaje técnico |
| 44 | `key_finding_human` | texto | Sí | ≤ 15 palabras, lenguaje de calle |
| 45 | `authors_limitations` | texto | Sí | limitaciones que declaran los autores |
| 46 | `surprise_type` | lista múltiple | Sí | `S1`…`S8` |
| 47 | `surprise_score` | entero | Sí | `0`-`5` |
| 48 | `series` | lista | Sí | `humano` · `reloj` · `sala` |
| 49 | `lenses_viable` | lista múltiple | Para `en_uso` | `L1;L2;L3;L4;L5` |
| 50 | `video_ids` | lista múltiple | Al publicar | IDs de `10_production/` |
| 51 | `notes` | texto | No | |

### 10.3 Fila de ejemplo (ficticia, solo para ilustrar el formato)

```csv
row_id,study_id,status,...,device_brand,device_model,...,condition,setting,unit,bias,loa_low,loa_high,mape,...,key_finding_human,...,surprise_type,surprise_score,series
STU-0000-01,STU-0000,verificado,...,MarcaEjemplo,Modelo Ejemplo 1,...,intervalos,laboratorio,lpm,4.2,-18.5,26.9,7.8,...,"De media casi acierta; en intervalos puede fallarte 25 pulsaciones",...,S2;S3,4,reloj
```

> ⚠️ Esta fila es inventada. **No se debe copiar a la base real.**

### 10.4 Control de calidad de la base
- **Semanal:** revisar que no queden filas en `extraido` más de 7 días sin verificar.
- **Mensual:** comprobar si hay retractaciones de los estudios en estado `en_uso`, y revisar los modelos nuevos que dejan antiguas filas existentes.
- **Trimestral:** informe de cobertura (estudios por variable, dispositivo y nivel) para planificar los siguientes sprints.
- **Nunca se borra una fila.** Si algo cambia (retractación, modelo antiguo, error detectado), se actualiza el estado y se anota en `notes` con la fecha.

---

## 11. Métricas del protocolo

| Métrica | Objetivo en las fases 0-2 |
|---|---|
| Estudios verificados por semana | 15-25 |
| Ratio de aceptación tras la criba | Se monitoriza (ni un 100% ni un 10%: ambos indican un mal filtro de búsqueda) |
| Filas con `surprise_score ≥ 4` | ≥ 20% de las verificadas |
| Vídeos generados por estudio aceptado | 2-3 de media |
| Vídeos corregidos tras publicar por un error de dato | **0** |
