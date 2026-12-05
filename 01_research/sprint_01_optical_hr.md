# SPRINT 01 — FRECUENCIA CARDÍACA ÓPTICA

> Plan operativo de 7 días para el Sprint 1 de investigación.
> Depende de: `00_strategy/positioning.md` · `00_strategy/editorial_line.md` · `01_research/research_protocol.md` · `00_strategy/roadmap_30d.md` · `01_research/studies_database_v1.csv`.
> Estado: v1.0 · Diciembre 2026 · Ejecuta: 1 persona · Dedicación: ~22 h.

---

## Objetivo del sprint

El sprint termina con **al menos 20 filas de frecuencia cardíaca (FC) verificadas**, con una meta de 30, y con el tiempo real por estudio medido.

---

## 1. Estudios prioritarios

### 1.1 Ya en la base

Zhang 2020 · Fuller 2020 · Miller 2022 · Gillinov 2017 · Dial 2025 · Shcherbina 2017 (solo la parte de FC). El orden y el motivo están en el apartado 8.

### 1.2 Nuevos a incorporar

Están ordenados por valor para el sprint: intervalos o esfuerzo alto, modelos actuales y dispositivos prioritarios.

| # | Estudio | Por qué entra | Nivel esperado |
|---|---|---|---|
| N1 | [Precisión de la FC óptica en 10 wearables comerciales según clima y actividad](https://doi.org/10.2196/85186) (JMIR, 2026) · DOI `10.2196/85186` | Los modelos más actuales: Garmin Vivosmart 5 y Vivoactive 5, Apple Watch SE, Polar Ignite 3 y Pacer, Oura Gen 3. Criterio: ECG de una banda Zephyr | B (confirmar n) |
| N2 | [Oropesa et al., validez concurrente de 16 pulsómetros PPG](https://www.mdpi.com/2076-3417/16/1/126) (Applied Sciences, 2026) · **DOI por confirmar** | El mayor ranking con HIIT: 10 atletas bien entrenados, banda Polar H9 como referencia. Incluye Apple Ultra y SE, varios Garmin y varios Polar | C (n = 10) |
| N3 | [Polar Verity Sense y Vantage V2, de actividad sedentaria a vigorosa](https://doi.org/10.2196/67110) (JMIR Cardio, 2025) · DOI `10.2196/67110` | Brazo frente a muñeca, hasta HIIT. 16 participantes, 9 actividades, frente a la Polar H10 | C (n = 16) |
| N4 | [Precisión de la FC en estados transitorios](https://pmc.ncbi.nlm.nih.gov/articles/PMC12568089) (2025) · **DOI por localizar** | WHOOP 4.0: aceptable en estado estable, menos preciso en las transiciones | Por confirmar (n) |
| N5 | [¿Son precisos los dispositivos de muñeca para medir la FC en ejercicio intenso?](https://doi.org/10.3390/bioengineering10020254) (Bioengineering, 2023) · DOI `10.3390/bioengineering10020254` | Umbral de alta intensidad: los autores piden cautela por encima de 150 lpm | Por confirmar |
| N6 | [Precisión de pulsómetros comerciales en atletas](https://doi.org/10.21037/cdt.2019.06.05) (Cardiovascular Diagnosis and Therapy, 2019) · DOI `10.21037/cdt.2019.06.05` | Atletas a esfuerzo alto | B (n ≈ 50, confirmar) |
| N7 | [Validez del reloj Polar Vantage M a distintas intensidades](https://doi.org/10.7717/peerj.10893) (PeerJ, 2021) · DOI `10.7717/peerj.10893` | Polar en prueba incremental: 30 participantes, ECG de 5 derivaciones | B |
| N8 | [Validación del sensor Polar OH1 en intensidad moderada y alta](https://doi.org/10.1371/journal.pone.0217288) (PLoS One, 2019) · DOI `10.1371/journal.pone.0217288` | Sensor de brazo frente a ECG, n = 24 | B |
| N9 | [Navalta et al., Polar Verity Sense y OH1 en trail running](https://doi.org/10.1038/s41598-023-38329-w) (Scientific Reports, 2023) · DOI `10.1038/s41598-023-38329-w` | Condición de campo real | Por confirmar |
| N10 | [Recomendaciones de INTERLIVE para validar pulsómetros de consumo](https://pmc.ncbi.nlm.nih.gov/articles/PMC8273688) (consenso) · **DOI por localizar** | **No da filas de datos.** Fija el marco para interpretar los resultados. Se lee el día 1 | D |

> N2, N4 y N10 no se registran en la base hasta tener su DOI confirmado.

---

## 2. Dispositivos prioritarios

| Prioridad | Dispositivos | Regla en este sprint |
|---|---|---|
| **1 · Extraer siempre** | Garmin (Forerunner, Fenix, Vivoactive, Vivosmart) · Apple Watch · Polar de muñeca (Vantage, Grit, Ignite, Pacer) · WHOOP 4.0 · Coros | Una fila por modelo y condición |
| **1 · Solo en reposo o de noche** | Oura | No mide FC continua en ejercicio comparable |
| **1 · Extraer si aparecen** | Samsung Galaxy Watch · Google/Fitbit | Fila completa (prioridad 1 según el protocolo, §5.1) |
| **2 · Extraer** | Polar Verity Sense / OH1 (brazo) | Para comparar brazo y muñeca |
| **Referencia** | Polar H10 / H9 / H7, ECG | Sin fila propia: van en `criterion` |
| **No se extraen** | Basis, Microsoft Band, Mio, TomTom, PulseOn | Se citan en `notes` de la fila 00 del estudio |

**Hueco conocido: Coros.** No hay ninguna validación de FC revisada por pares que cumpla el protocolo. Si en la criba sigue sin aparecer, se registra como hueco y no se rellena con pruebas de creadores de contenido (motivo R01).

---

## 3. Orden exacto de análisis

Las revisiones van primero y los 5 primeros estudios se cronometran: son la calibración del sprint. ⏱ = cronometrado.

| Día | Bloque | Tareas | Horas |
|---|---|---|---|
| **1** | Preparación, marco y calibración | Descargar los PDF y crear la carpeta del sprint (30 min) → leer N10, INTERLIVE (30 min) → **Zhang** ⏱ (1 h) → **Fuller**, solo FC ⏱ (1 h) | 3 |
| **2** | Calibración con estudios de la base | **Gillinov** ⏱ (1 h) → **Shcherbina**, solo FC ⏱ (45 min) → **Miller**, solo FC ⏱ (1 h 15) → nota de calibración (30 min) | 3,5 |
| **3** | Cerrar la base y cribar los nuevos | **Dial**, FC en reposo (45 min) → criba de N1-N9: confirmar DOI y n, aceptar o rechazar (1 h 45) → verificar las filas del día 1 (1 h) | 3,5 |
| **4** | Nuevos de alto valor | **N1** (1 h 30) → **N2** (1 h 30) → **N3** (1 h) | 4 |
| **5** | Intensidad y transiciones | **N4** (1 h) → **N5** (45 min) → **N6** (45 min) → verificar las filas de los días 2-4 (1 h 30) | 4 |
| **6** | Completar y verificar | **N7** (45 min) → **N8** o **N9**, según el tiempo (45 min) → verificar lo pendiente (1 h 30) | 3 |
| **7** | Cierre del sprint | Control de calidad de la base · recuento · tabla de cobertura dispositivo × condición · lista de huecos | 1,5-2 |

**Regla de calibración:** al terminar el día 2 se calcula el tiempo medio por estudio. Si supera los 45 minutos, el día 6 se dedica solo a verificar y N7-N9 pasan a la reserva.

---

## 4. Variables a extraer de cada estudio

Cada estudio tiene una ficha (fila `-00`) y una fila de datos por cada combinación de dispositivo y condición (`-01`, `-02`…).

### 4.1 Ficha del estudio (fila `-00`)

Referencia completa · DOI · tipo · nivel · calidad (1-5) · n · población · sexo · nivel deportivo · financiación y conflictos · protocolo general · limitaciones declaradas.

### 4.2 Filas de datos

| Grupo | Variables | Columna |
|---|---|---|
| Dispositivo | Marca, modelo exacto, firmware si consta, estado del modelo | `device_brand` · `device_model` · `firmware` · `model_status` |
| Colocación | Muñeca o brazo, interior o exterior | `notes` |
| Criterio | ECG (n.º de derivaciones) o banda de pecho (modelo) | `criterion` |
| Condición | Reposo, sueño, carrera continua, intervalos, ciclismo, fuerza u otra | `condition` |
| Intensidad | Rango de FC o % de la FC máxima de esa condición | `notes` |
| Error sistemático | Sesgo en lpm, **siempre dispositivo − criterio** | `bias` |
| Error individual | Límites de acuerdo al 95% | `loa_low` · `loa_high` |
| Error porcentual | MAPE | `mape` |
| Acuerdo | ICC; r solo como complemento | `icc` · `r` |
| Otros | MAE, CCC, % de datos perdidos o tasa de éxito | `other_stats` → `MAE=…;CCC=…;perdidos=…%` |
| Procesado | Frecuencia de muestreo, promediado, eliminación de artefactos | `notes` |
| Trazabilidad | Tabla, figura y página | `source_ref` |

**El porcentaje de datos perdidos es obligatorio.** Un reloj que acierta pero no registra la mitad de la sesión también es un hallazgo.

---

## 5. Registro en `studies_database_v1.csv`

1. **La fila `-00` es la ficha del estudio:** guarda el estado y los datos generales, sin números de dispositivos. Las 12 filas actuales ya siguen este formato.
2. **Las filas de datos llevan `-01`, `-02`…** con el mismo `study_id`. Ejemplo: Miller va de `STU-0003-01` a `STU-0003-06`, una fila por dispositivo con FC nocturna.
3. **`variable = fc` en todas las filas del sprint.** Si un estudio también trae HRV o sueño, esas filas no se extraen ahora: se anotan en `notes` de la fila 00 como "pendiente: hrv, sueño".
4. **Convención de signo:** el sesgo es siempre dispositivo − criterio. Si el artículo lo da al revés, se invierte el signo, se marca `own_calc=sí` y la fórmula se anota en `notes`.
5. **Valores contradictorios:** manda la tabla, luego el texto y por último el resumen. La discrepancia se anota en `notes`.
6. **Estados:** las filas de datos nacen en `extraido`. La fila 00 pasa a `verificado` cuando lo están todas sus filas de datos.
7. **Autoría:** `extracted_by = CL` si la preextracción la hace Claude, y `verified_by` = iniciales de quien verifica. Nunca la misma persona en las dos columnas.
8. **Rechazos con su código.** Ya hay tres identificados para la criba del día 3:
    - Bellenger 2021 (WHOOP 2.0): 6 participantes → **R09**.
    - Resumen de congreso sobre Garmin Instinct en entrenamiento de fuerza → **R08**.
    - Preprint del Garmin Forerunner 945 / Apple Watch 4 / Polar OH1 → nivel E como máximo; antes se comprueba si llegó a publicarse.
9. **Hallazgo en lenguaje llano:** `key_finding_human` en 15 palabras como máximo. `surprise_type` y `surprise_score` se rellenan según el protocolo, §7.

---

## 6. Criterio de fila verificada

Una fila pasa a `verificado` **solo si cumple los 8 puntos**, comprobados con el PDF abierto. Si falla uno, vuelve a `extraido` con el motivo en `notes`.

- [ ] Cada número coincide con la tabla o figura que cita `source_ref`, incluidos el signo y la unidad.
- [ ] El modelo exacto del dispositivo coincide con la sección de métodos.
- [ ] El criterio y la condición están bien asignados; por ejemplo, un HIIT no se registra como carrera continua.
- [ ] Si el valor sale de una figura, está marcado `approx=sí`.
- [ ] Si hay cálculo propio, está marcado `own_calc=sí` y la fórmula está en `notes`.
- [ ] `key_finding_human` no dice más de lo que dicen los datos: no generaliza a toda la marca ni a otro modelo.
- [ ] La financiación y los conflictos están registrados en la fila 00.
- [ ] `verified_by` es distinto de `extracted_by`.

---

## 7. Número realista de filas verificadas

| Concepto | Estimación |
|---|---|
| Horas del sprint | 20-25 h |
| Extracción | ~12 h |
| Verificación | ~5 h |
| Búsqueda, criba y cierre | ~5 h |
| Tiempo medio por estudio (extracción) | 40-60 min |
| Estudios extraídos | 12-14 |
| Filas de FC por estudio (media) | 2-4 |
| Verificación por fila | 6-10 min |

**Previsión: 25-40 filas verificadas · Objetivo de gestión: 30 · Mínimo para cerrar el sprint: 20.**

**Regla contra la inflación:** como máximo 3 condiciones por dispositivo y estudio, eligiendo siempre reposo, la condición continua más intensa e intervalos. Estudios como N1 (10 dispositivos) o N2 (16 dispositivos) podrían dar más de 30 filas cada uno; con esta regla, 30 filas son 30 hallazgos y no ruido.

---

## 8. Estudios de la base con prioridad máxima

| Orden | Estudio | Filas de FC previstas | Por qué va primero |
|---|---|---|---|
| **1** | **Zhang 2020** (A) · `STU-0008` | 4-6, por condición de actividad | Es la revisión que da el marco: error pequeño en reposo y creciente en fuerza (+3 lpm de error por cada +10 lpm de FC) |
| **2** | **Fuller 2020** (A) · `STU-0006` | 2-4, por marca | Visión general de marcas en FC |
| **3** | **Miller 2022** (B) · `STU-0003` | 6 | Seis dispositivos la misma noche, con una diferencia enorme entre el mejor y el peor |
| **4** | **Gillinov 2017** (B) · `STU-0010` | 4-6 | Efecto de la modalidad de ejercicio: cinta, bicicleta, elíptica con y sin brazos |
| **5** | **Dial 2025** (C) · `STU-0004` | 4 (FC en reposo) | Los modelos más actuales de la base. Garmin quedó fuera de su análisis de FC en reposo |
| **6** | **Shcherbina 2017** (B) · `STU-0007` | 2-3 | Prioridad más baja: modelos descatalogados. Sirve como antecedente |

**Fuera de este sprint:** Molina-Garcia (`STU-0001`), Engel (`STU-0002`), Lambe (`STU-0005`), Schyvens (`STU-0009`) y Lu (`STU-0012`, en criba). No se tocan en esta semana.

---

## 9. Qué falta para completar el sprint

| Hueco | Situación | Cómo se cubre |
|---|---|---|
| **Intervalos con modelos actuales** | Es el hueco más importante | N1, N2, N3 |
| **WHOOP en ejercicio o transiciones** | Solo hay datos nocturnos | N4 |
| **Esfuerzo alto (> 150 lpm)** | Poca evidencia | N5, N6 |
| **Polar de muñeca en prueba incremental** | Poca evidencia | N7 |
| **Brazo frente a muñeca** | Sin datos | N3, N8, N9 |
| **Coros** | Sin evidencia válida | Búsqueda específica en la criba del día 3. Si no aparece, se registra como hueco |
| **Entrenamiento de fuerza con un estudio publicado** | Solo hay un resumen de congreso (R08) | Zhang como única fuente; queda abierto como hueco |
| **Garmin y Apple de gama alta actuales en intervalos** (Forerunner 9xx, Fenix 7/8, Apple Watch Series 9 o posterior) | No ha aparecido en la búsqueda inicial | Búsqueda específica en la criba del día 3, con las plantillas del protocolo, §6.2 |

---

## Criterio de cierre del sprint (día 7)

- [ ] Al menos 20 filas de FC en estado `verificado`
- [ ] Tiempo medio por estudio medido y anotado
- [ ] Tabla de cobertura dispositivo × condición
- [ ] Huecos restantes anotados, cada uno con su búsqueda pendiente
- [ ] Todos los rechazos registrados con su código R
