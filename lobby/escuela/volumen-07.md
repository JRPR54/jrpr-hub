# GUÍA DEL LENGUAJE DEL TRADING — VOLUMEN 7
## Grado 7 · ICT Intermedio: ¿Dónde está caro y dónde está barato?

> **Antes de empezar:** Esto es material educativo. ICT (Inner Circle Trader) es la metodología creada por Michael J. Huddleston. Aquí aprendes el *lenguaje* y la *lógica* de sus conceptos. Nada de esto es una señal, una receta ni una promesa de ganancias. Cada concepto es un filtro para pensar mejor, no un botón mágico.

En los volúmenes anteriores aprendiste piezas sueltas: liquidez, order blocks, fair value gaps, estructura. En este volumen aprendes a **ubicar** esas piezas. Porque una misma zona no vale lo mismo en cualquier parte del gráfico: depende de si el precio está en la parte cara del rango o en la parte barata.

Eso, en cristiano, es todo este volumen.

---

## LECCIÓN 1 — El Dealing Range: el rango que manda

**En cristiano:** Antes de hablar de caro o barato, necesitas un rango. Sin rango, no hay medida.

El **Dealing Range** es el tramo entre un **swing high importante** (un máximo claro) y un **swing low importante** (un mínimo claro). Es la "cancha" donde el precio está jugando ahora mismo.

**Cómo se marca, paso a paso:**

1. Busca el movimiento impulsivo más reciente y claro en tu temporalidad de análisis (ejemplo: el impulso del día en 1H o 4H).
2. Marca el mínimo donde empezó y el máximo donde terminó (o al revés, si el movimiento fue bajista).
3. Ese tramo completo es tu dealing range. No lo cambies a mitad del análisis.

**Ejemplo con el Nasdaq (NQ):**
El NQ hace un mínimo en 24,800 y sube con fuerza hasta 25,200. Tu dealing range es 24,800 – 25,200. Son 400 puntos de cancha. Todo lo que evalúes en este volumen se mide dentro de ese tramo.

**Ejemplo con el oro (GC):**
El oro cae de 4,050 a 3,950. Tu dealing range es 3,950 – 4,050. Aunque el movimiento fue bajista, el rango es el mismo concepto: un máximo, un mínimo, y el precio moviéndose entre los dos.

**Errores comunes:**

- Marcar rangos con swings chiquitos que no significan nada. Un rango válido nace de un movimiento que **barrió liquidez o rompió estructura**, no de cualquier sube-y-baja.
- Mover los extremos cada vez que el precio se mueve un poco. Si cambias la cancha a cada rato, todas tus medidas salen falsas.
- Olvidar que los rangos viven **uno dentro de otro**: el rango de 5 minutos puede estar en la parte alta del rango de 4 horas. Cuando hay conflicto, manda el rango de la temporalidad mayor.

> **Idea clave:** Primero la cancha. Después, dónde está el precio dentro de ella.

---

## LECCIÓN 2 — Equilibrium: el 50%, el precio justo del rango

**En cristiano:** El **Equilibrium (EQ)** es la mitad exacta del dealing range. Ni caro ni barato: el punto de balance.

**La cuenta es simple:**

> Equilibrium = (Máximo del rango + Mínimo del rango) ÷ 2

Siguiendo el ejemplo del NQ: (25,200 + 24,800) ÷ 2 = **25,000**. Ese es el equilibrium de ese rango.

Con el oro: (4,050 + 3,950) ÷ 2 = **4,000**. Fíjate que a veces el EQ cae en un número redondo, pero eso es coincidencia: lo que vale es que es el 50% de *tu* rango.

**¿Pa' qué sirve el EQ?**

- Es la **línea que divide** el rango en dos mitades (eso lo ves en la próxima lección).
- Actúa como **imán y punto de decisión**: cuando el precio se pasa rato dudando alrededor del 50%, el mercado te está diciendo que está en balance, sin ventaja clara pa' ningún lado.
- Es una referencia de **valor justo** dentro del rango: por encima de él pagas de más; por debajo, pagas de menos — siempre *relativo a ese rango*, no en términos absolutos.

**Lo que el EQ NO es:**

- No es una entrada por sí solo. Es una línea de referencia, no una señal.
- No es fijo pa' siempre. Cuando se forma un rango nuevo (un impulso nuevo que barre liquidez o rompe estructura), se calcula un EQ nuevo.

**Cómo lo marcas:** Con la herramienta de Fibonacci de tu plataforma, anclada del swing low al swing high del rango. El nivel 0.5 es tu equilibrium. La mayoría de los traders ICT dejan visible solo ese 50% y las zonas que verás en las próximas lecciones, pa' no llenar el gráfico de líneas.

> **Idea clave:** El 50% no te dice qué hacer. Te dice *dónde estás parado*.

---

## LECCIÓN 3 — Premium: la parte cara del rango

**En cristiano:** **Premium** es la mitad de arriba del dealing range: todo lo que está **por encima del equilibrium**. Ahí el precio está "caro" comparado con el propio rango.

**La lógica ICT, simple:**

- En premium, el precio ya recorrió más de la mitad del tramo. Comprar ahí es pagar caro dentro de la cancha actual.
- Por eso, en la metodología ICT, premium es territorio donde se **favorecen las ventas (cortos) cuando el sesgo es bajista**: vendes caro pa' buscar el movimiento de vuelta hacia el equilibrium y más abajo.

**Ejemplo con el NQ:**
Rango 24,800 – 25,200, EQ en 25,000. Si el precio está en 25,150, está en premium — bien arriba en la cancha. Si tu sesgo del día es bajista y ahí arriba aparece una zona de venta (un order block bajista, un FVG bajista), esa zona tiene el viento a favor: está en el lugar correcto del rango.

**Ejemplo con el oro:**
Rango 3,950 – 4,050, EQ en 4,000. Precio en 4,035 = premium. Comprar oro ahí, dentro de ese rango, es pagar el precio casi completo del tramo.

**Ojo con esto, que es donde mucha gente se confunde:**

- Premium **no significa** "el precio va a bajar seguro". Significa "aquí está caro *dentro de este rango*". Si el sesgo es alcista y el precio rompe y crea un rango nuevo, el premium de hoy queda en el pasado.
- Premium es un **filtro de ubicación**, no una predicción. Te ayuda a descartar compras malas, no a adivinar el futuro.
- La misma zona puede ser premium en 15 minutos y discount en 4 horas. Por eso manda la temporalidad mayor.

> **Idea clave:** En premium no se compra por impulso. En premium, con sesgo bajista, se observan ventas.

---

## LECCIÓN 4 — Discount: la parte barata del rango

**En cristiano:** **Discount** es la mitad de abajo del dealing range: todo lo que está **por debajo del equilibrium**. Ahí el precio está "barato" comparado con el propio rango.

Es el espejo de la lección anterior:

- En discount, el precio ya retrocedió más de la mitad del tramo. Vender ahí es vender barato dentro de la cancha actual.
- En la metodología ICT, discount es territorio donde se **favorecen las compras (largos) cuando el sesgo es alcista**: compras barato pa' buscar el movimiento de vuelta hacia el equilibrium y más arriba.

**Ejemplo con el NQ:**
Mismo rango: 24,800 – 25,200, EQ en 25,000. El precio retrocede a 24,880. Está en discount. Si tu sesgo es alcista y justo ahí hay un order block alcista o un FVG alcista sin usar, esa zona está en el lugar correcto del rango pa' observar una compra.

**Ejemplo con el oro:**
Rango 3,950 – 4,050, EQ en 4,000. El precio baja a 3,965: discount profundo, cerca del fondo de la cancha. En un día de sesgo alcista, esa es la zona donde ICT te enseña a estar atento — no a comprar a ciegas, sino a buscar confirmación ahí.

**La regla completa, en una frase:**

> **Compras se buscan en discount con sesgo alcista. Ventas se buscan en premium con sesgo bajista.**

Fíjate que la frase tiene dos condiciones: el **lugar** (premium/discount) y el **sesgo** (la dirección que manda la temporalidad mayor). Sin sesgo, el lugar solo no basta. Sin el lugar correcto, el sesgo solo tampoco: puedes tener razón en la dirección y aun así entrar en el peor precio posible.

**El error clásico que este concepto corrige:** Comprar porque "ya subió mucho y va a seguir" cuando el precio está en lo más alto del rango, o vender porque "está cayendo fuerte" cuando ya está en el fondo. Eso es operar por emoción. Premium/discount te obliga a preguntar primero: *¿dónde estoy parado en la cancha?*

> **Idea clave:** Discount no es "compra ya". Es "aquí es donde vale la pena mirar si vas a comprar".

---

## LECCIÓN 5 — PD Arrays: las zonas donde el precio reacciona

**En cristiano:** Un **PD Array** es cualquier zona o nivel del gráfico donde, según ICT, el precio tiende a reaccionar. PD viene de **Premium/Discount Array**: son las piezas que viven dentro del dealing range, arriba o abajo del equilibrium.

Piensa en el dealing range como la cancha, y en los PD arrays como las **posiciones de los jugadores** dentro de ella. No todas las posiciones valen igual, y la misma posición vale distinto según en qué mitad de la cancha esté.

**Los PD arrays principales que ya conoces o vas a conocer:**

| PD Array | Qué es, en una línea |
|---|---|
| **Old High / Old Low** | Máximos y mínimos viejos donde descansa liquidez |
| **Rejection Block** | Zona que nace de una mecha larga de rechazo en un extremo |
| **Order Block (OB)** | Última vela contraria antes de un desplazamiento fuerte |
| **Fair Value Gap (FVG)** | Hueco de 3 velas que el desplazamiento deja sin llenar |
| **Liquidity Void** | Tramo que el precio cruzó tan rápido que casi no negoció ahí |
| **Breaker Block** | Un order block que falló y se voltea: pasa a trabajar al revés |
| **Mitigation Block** | Bloque que se forma cuando el precio vuelve a tocar un order block ya usado |

**La matriz ICT (cómo se ordenan en el rango):**

ICT presenta los PD arrays como dos listas espejo, desde los extremos del rango hacia el equilibrium:

- **Desde arriba (premium), pa' sesgo bajista:** Old High → Rejection Block → Order Block bajista → FVG bajista → Liquidity Void → (hacia el EQ) Breaker / Mitigation.
- **Desde abajo (discount), pa' sesgo alcista:** Old Low → Rejection Block → Order Block alcista → FVG alcista → Liquidity Void → (hacia el EQ) Breaker / Mitigation.

**Lo más importante de esta lección no es la lista. Es esto:**

> El mismo order block alcista es una zona de compra de calidad si está en **discount**, y una zona pobre si está en **premium**. El array no manda solo: manda el array **en el lugar correcto del rango**.

**Ejemplo con el NQ:**
Hay un FVG alcista en 25,120 y un order block alcista en 24,870, con el rango 24,800 – 25,200 y sesgo alcista. El FVG está en premium: pa' un largo, es mala ubicación. El order block está en discount: esa es la zona que se observa. Dos arrays alcistas, dos calidades distintas — la diferencia es el lugar.

> **Idea clave:** No preguntes solo "¿hay un array?". Pregunta "¿hay un array **en mi mitad del rango**?".

---

## LECCIÓN 6 — El orden de prioridad de los PD Arrays

**En cristiano:** Cuando hay varias zonas a la vez, necesitas saber cuál mirar primero. ICT enseña una jerarquía de convicción. No es una ley física — las fuentes de ICT varían un poco en el orden exacto — pero el acuerdo general es claro.

**Jerarquía general, de mayor a menor convicción:**

1. **Order Block en un extremo del rango** — fresco, sin usar (unmitigated), nacido de un desplazamiento limpio. Es la referencia más fuerte.
2. **Breaker Block** — un order block que falló y ahora trabaja al revés; gana fuerza en su segundo toque.
3. **Fair Value Gap** — fresco, sin llenar, en premium profundo (pa' ventas) o discount profundo (pa' compras), y creado con desplazamiento.
4. **Mitigation Block** — útil cuando el order block original ya fue usado.
5. **Rejection Block** — el rechazo con mecha en un extremo; válido, pero más débil solo.
6. **Equilibrium** — se usa como pivote de decisión cuando no hay un bloque o un gap limpio.
7. **Nivel genérico** — un número redondo o un swing menor: la convicción más baja.

**Pero el orden no es lo único. Estos factores suben o bajan la calidad de CUALQUIER array:**

- **Fresco vs. usado:** Una zona que el precio todavía no ha vuelto a tocar vale más que una ya visitada varias veces. Cada visita la desgasta.
- **Profundidad:** Un FVG en discount *profundo* (cerca del fondo del rango) pesa más que uno justo debajo del EQ.
- **Confluencia de temporalidad mayor:** Un FVG de 5 minutos que cae justo dentro de un order block de 4 horas vale más que ese mismo FVG solo.
- **Confluencia entre arrays:** Cuando un order block y un FVG se **solapan** en el mismo precio, la zona combinada pesa más que cada uno por separado.
- **Hora del día:** Un array que se forma o se toca dentro de una ventana activa del día vale más que el mismo array en horas muertas (esto se desarrolla en el Volumen 8, con las killzones).

**Cómo usar la jerarquía sin complicarte:**

1. Define el rango y tu mitad (premium o discount, según tu sesgo).
2. Lista los arrays que están en tu mitad.
3. Ordénalos: primero los de mayor jerarquía, frescos y con confluencia.
4. El primero de esa lista es tu zona principal de observación. Los demás son secundarios.

> **Idea clave:** La jerarquía no elimina tu juicio. Te evita tratar todas las zonas como si valieran lo mismo.

---

## LECCIÓN 7 — OTE: la zona de entrada óptima (0.62 – 0.79)

**En cristiano:** **OTE** significa **Optimal Trade Entry** — "entrada óptima de la operación". Es una franja específica del rango: el retroceso entre el **62% y el 79%** de un impulso. Dentro de esa franja, el nivel que ICT marca como el centro es el **0.705** (el 70.5%).

**Dónde cae la franja, según la dirección:**

- **Pa' un largo (sesgo alcista):** El precio sube en un impulso y luego retrocede. La zona OTE está **abajo, en discount profundo**: entre el 62% y el 79% de retroceso de esa subida.
- **Pa' un corto (sesgo bajista):** El precio baja en un impulso y luego rebota. La zona OTE está **arriba, en premium profundo**: entre el 62% y el 79% de retroceso de esa bajada.

**Ejemplo con números, NQ:**
Impulso alcista de 24,800 a 25,200 (400 puntos). El retroceso OTE pa' buscar un largo:

- 62% de retroceso: 25,200 − (0.62 × 400) = **24,952**
- 70.5% de retroceso: 25,200 − (0.705 × 400) = **24,918**
- 79% de retroceso: 25,200 − (0.79 × 400) = **24,884**

La franja OTE es **24,884 – 24,952**, con el centro en 24,918. Fíjate: toda la franja está debajo del EQ (25,000). Eso no es casualidad: el OTE de un largo *vive* en discount, y el de un corto *vive* en premium.

**Cómo se usa, paso a paso:**

1. **Primero el impulso.** Necesitas un tramo limpio con desplazamiento, en la dirección de tu sesgo. Sin impulso claro, no hay OTE que valga.
2. **Ancla el Fibonacci** en ese impulso (del swing low al swing high si fue alcista; al revés si fue bajista) y marca la franja 0.62 – 0.79, con el 0.705 en el centro.
3. **Espera el retroceso.** El precio tiene que *volver* a la franja. No se persigue.
4. **Busca un PD array dentro de la franja.** Esto es obligatorio en la enseñanza ICT: un FVG, un order block o un breaker *dentro* del OTE. La franja sola, sin array, es convicción baja.
5. **La referencia de invalidación** está justo más allá del 0.79: si el precio se pasa de ahí con fuerza, la idea del retroceso "sano" se debilita, porque ya casi deshizo el impulso completo.

> **Idea clave:** El OTE no es una zona mágica. Es la parte profunda de tu mitad del rango, medida con números.

---

## LECCIÓN 8 — OTE sin humo: cómo NO convertirlo en receta mágica

Esta lección es corta y es de las más importantes del volumen.

**Lo que el OTE es:** Una herramienta de **ubicación y paciencia**. Te dice "si el precio va a retroceder, esta es la franja donde un retroceso sigue siendo sano pa' la idea original, y donde el riesgo se puede medir mejor porque estás cerca de la invalidación".

**Lo que el OTE NO es:**

- **No es una garantía.** El precio puede cruzar la franja entera y seguir. El 0.705 no tiene poderes: es el punto medio entre 0.62 y 0.79, nada más.
- **No funciona sin contexto.** Un OTE sin sesgo de temporalidad mayor, sin impulso con desplazamiento y sin PD array dentro, es solo tres líneas en un gráfico.
- **No se usa en cualquier retroceso.** Si anclas el Fibonacci en un tramo cualquiera, sacas una franja cualquiera. La calidad del OTE depende de la calidad del impulso que mediste.
- **No sustituye tu gestión de riesgo.** Entrar "en el OTE" con un tamaño que no aguantas no es disciplina ICT: es lo contrario.

**La frase que resume el uso correcto:**

> El OTE te ayuda a **esperar el precio en un buen lugar**. No te dice que el precio va a respetar ese lugar.

**Ejemplo con el oro, completo:**
El oro impulsa de 3,950 a 4,050 (100 dólares) con desplazamiento y tu sesgo en 4H es alcista. Marcas el OTE del retroceso: entre 3,971 (79%) y 3,988 (62%), centro en 3,979.5 (0.705). Esperas. El precio retrocede a 3,982 y justo ahí hay un FVG alcista de 15 minutos sin llenar. *Esa combinación* — sesgo + impulso + franja OTE + PD array — es el escenario que ICT enseña a observar. Si el precio nunca baja a la franja, no pasó nada: no se persigue. Si baja y cruza el 3,971 con fuerza sin reaccionar, la idea se invalida y se acepta.

> **Idea clave:** La disciplina del OTE no es entrar en la franja. Es **no entrar fuera de ella** cuando tu plan decía esperar.

---

## RESUMEN DEL VOLUMEN 7

1. **Dealing Range:** la cancha — swing high y swing low importantes. Sin rango no hay medida.
2. **Equilibrium:** el 50% del rango. La línea del precio justo y el punto de balance.
3. **Premium:** arriba del EQ. Caro. Con sesgo bajista, ahí se observan ventas.
4. **Discount:** debajo del EQ. Barato. Con sesgo alcista, ahí se observan compras.
5. **PD Arrays:** las zonas de reacción dentro del rango (order blocks, FVGs, breakers, niveles viejos, etc.). Valen según el lugar donde estén.
6. **Prioridad:** order block fresco en extremo > breaker > FVG fresco > mitigation > rejection > EQ > nivel genérico. Frescura, profundidad y confluencia suben la calidad.
7. **OTE:** franja de retroceso 0.62 – 0.79, centro 0.705. Siempre con PD array adentro. Nunca como receta mágica.

---

## ✍️ TU ESPACIO DE ESTUDIO

**1. Explica con tus palabras qué es un dealing range, como si se lo contaras a alguien que nunca ha visto un gráfico:**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**2. Agarra un gráfico reciente del NQ. Marca un impulso claro y escribe los datos:**

- Swing low: ____________  Swing high: ____________
- Equilibrium (la cuenta hecha por ti): ____________
- ¿Dónde cerró el precio la última vez que miraste: premium o discount? ____________

**3. ¿Por qué un order block alcista en premium es una zona pobre pa' comprar, aunque el bloque se vea "perfecto"?**

________________________________________________________________________

________________________________________________________________________

**4. De los PD arrays que hay ahora mismo en tu mitad del rango en el oro, ¿cuál tiene mayor prioridad y por qué?**

________________________________________________________________________

________________________________________________________________________

**5. Escribe la frase del OTE con tus palabras: ¿qué te ayuda a hacer y qué NO te promete?**

________________________________________________________________________

________________________________________________________________________

**6. Describe un momento en que compraste en premium o vendiste en discount por emoción. ¿Qué habrías hecho distinto con lo de este volumen?**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

**1. (Selección múltiple)** El equilibrium de un rango con máximo en 25,400 y mínimo en 25,000 es:
- A) 25,400
- B) 25,200
- C) 25,100
- D) 25,000

**2. (Selección múltiple)** El precio está por encima del equilibrium. Está en:
- A) Discount
- B) Equilibrium
- C) Premium
- D) OTE siempre

**3. (Respuesta corta)** ¿Qué dos extremos definen un dealing range?

**4. (Selección múltiple)** Con sesgo alcista, ICT enseña a buscar compras principalmente en:
- A) Premium, porque ahí hay momentum
- B) Discount, porque ahí el precio está barato dentro del rango
- C) Exactamente en el equilibrium, siempre
- D) Cualquier lugar, el lugar no importa

**5. (Selección múltiple)** ¿Cuál de estos tiene la MAYOR prioridad en la jerarquía general de PD arrays?
- A) Un número redondo
- B) El equilibrium sin nada más
- C) Un order block fresco y sin usar en un extremo del rango
- D) Un rejection block ya tocado tres veces

**6. (Respuesta corta)** La franja OTE va del ______% al ______% de retroceso, y su nivel central es el ______.

**7. (Selección múltiple)** El OTE de un LARGO (sesgo alcista) se encuentra:
- A) En premium, arriba del EQ
- B) Exactamente en el EQ
- C) En discount, debajo del EQ
- D) Fuera del dealing range

**8. (Respuesta corta)** Menciona DOS factores que suben la calidad de cualquier PD array, además de su tipo.

**9. (Selección múltiple)** Un FVG alcista aparece dentro de la franja OTE de un impulso alcista, con sesgo alcista en 4H. Según ICT, eso es:
- A) Una garantía de que el precio subirá
- B) Una confluencia de mayor calidad que el FVG solo o la franja sola
- C) Una señal pa' entrar con cualquier tamaño
- D) Irrelevante, el OTE no se combina con nada

**10. (Respuesta corta)** El precio está en discount en el gráfico de 5 minutos, pero en premium en el de 4 horas. ¿Cuál lectura manda y por qué?

---
---

## ⚠️ CLAVE DE RESPUESTAS — no mires hasta terminar

**1. B) 25,200.** Equilibrium = (25,400 + 25,000) ÷ 2 = 25,200. Es el 50% exacto del rango.

**2. C) Premium.** Todo lo que está por encima del equilibrium es premium (caro dentro del rango). OTE no es automático: es una franja específica de retroceso, no "todo lo que está arriba".

**3. Un swing high importante y un swing low importante.** Deben ser extremos significativos — idealmente de un movimiento que barrió liquidez o rompió estructura — no swings menores sin significado.

**4. B) Discount.** La regla ICT: compras en discount con sesgo alcista, ventas en premium con sesgo bajista. El momentum en premium (opción A) es justo la trampa de comprar caro.

**5. C) Un order block fresco y sin usar en un extremo del rango.** Encabeza la jerarquía general: tipo fuerte + frescura + ubicación extrema. Las demás opciones son de convicción baja o están desgastadas por los toques.

**6. 62% al 79%, centro 0.705 (70.5%).** Esos tres números — 0.62, 0.705, 0.79 — definen la franja OTE según ICT.

**7. C) En discount, debajo del EQ.** El retroceso del 62–79% de un impulso alcista cae necesariamente debajo del 50%. El OTE de un corto es el espejo: cae en premium.

**8. Cualquiera dos de:** frescura (zona sin usar/unmitigated), profundidad dentro de su mitad del rango, confluencia con un array de temporalidad mayor, solapamiento con otro PD array, y formarse o tocarse en una ventana activa del día. Todos suben la convicción de la zona sin importar su tipo.

**9. B) Una confluencia de mayor calidad.** ICT enseña el OTE *con* un PD array adentro: franja + array + sesgo alineados pesan más que cada pieza sola. Nunca es garantía (A) ni autoriza cualquier tamaño (C).

**10. Manda la de 4 horas (la temporalidad mayor).** Los rangos viven anidados y la lectura de la temporalidad mayor tiene precedencia: si en 4H estás en premium, la lectura de "barato" de 5 minutos es solo un retroceso local dentro de un precio caro en el panorama grande.

---

*Fin del Volumen 7 — Grado 7. En el Volumen 8 (Grado 8) entramos a ICT avanzado: las horas que importan (killzones), el guion del día en tres actos (Power of 3), la divergencia entre activos (SMT), el Modelo 2022 completo y el Judas Swing.*

════════════════════════════════════════
