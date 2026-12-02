# VOLUMEN 5 — Liquidez (enfoque ICT)
## Grado 5

> **Guía de Lenguaje de Trading — JRPR**
> Todo esto es **educativo**. No es una señal, no es una promesa de ganancia y no sustituye tu plan de riesgo. ICT (Inner Circle Trader) es la metodología de Michael J. Huddleston: leer el precio preguntándote **dónde están las órdenes esperando** y **hacia dónde es más probable que el precio vaya a buscarlas**.

---

## Antes de empezar: la idea en cristiano

En el mercado normal, "liquidez" suena a palabra de banco. En ICT es más simple:

**Liquidez = órdenes que están descansando en un precio, esperando que las toquen.**

No las ves en el gráfico. No salen en el order book de tu plataforma como una lista bonita. Pero puedes **inferir** dónde están, porque casi todo el mundo pone sus stops en los mismos sitios obvios:

- Encima de un máximo que se ve claro.
- Debajo de un mínimo que se ve claro.
- Encima de una resistencia / debajo de un soporte.

Cuando mucha gente pone órdenes en el mismo sitio, eso forma una **piscina de órdenes**. A eso ICT le llama *liquidity pool*.

Y la idea central de este volumen es una sola:

> **El precio tiende a moverse de una piscina de liquidez a la otra.**

No siempre. No como ley. Pero si entiendes dónde están las piscinas, dejas de preguntarte solo "¿sube o baja?" y empiezas a preguntarte algo mejor: **"¿qué piscina está más cerca y todavía no la han tocado?"**

---

## Lección 1 — Qué es un pool de liquidez

**Definición:** Un *liquidity pool* (piscina de liquidez) es una **zona de precio donde se acumula un grupo grande de órdenes en espera**: stop loss, órdenes de entrada por ruptura y órdenes de cierre de posiciones.

### ¿Por qué se acumulan ahí?

Porque el comportamiento humano es predecible:

1. El que está **corto** (vendió esperando que baje) protege su posición con un stop de compra **encima** del precio, normalmente encima de un máximo visible.
2. El que está **largo** (compró esperando que suba) protege su posición con un stop de venta **debajo** del precio, normalmente debajo de un mínimo visible.
3. El que espera una **ruptura** pone su orden de entrada justo al otro lado del nivel: compra encima del máximo o vende debajo del mínimo.

Junta cientos de esas órdenes en el mismo nivel y tienes una piscina.

### ¿Por qué le importa eso al precio?

Una orden grande necesita contraparte. Si alguien necesita comprar mucho, necesita mucha gente vendiendo (o stops de venta activándose) al mismo tiempo. Las piscinas son donde esa contraparte está concentrada. Por eso, en la lectura ICT, el precio es "atraído" hacia las piscinas: ahí es donde un participante grande puede llenar su posición.

**Ojo honesto:** esto es una forma de *leer* el gráfico, no una foto del order book real. Los stops no se ven. Es una inferencia basada en dónde la gente *suele* ponerlos. Úsalo como mapa de probabilidades, no como certeza.

### Ejemplo — Nasdaq (NQ)

Imagina el NQ haciendo un máximo claro en la mañana de Nueva York. Todo el que vendió ese techo puso su stop unos puntos por encima. Todo el que espera ruptura puso su compra unos puntos por encima. Encima de ese máximo hay una piscina. Si el precio sube y la toca, no es "casualidad": fue a donde estaban las órdenes.

---

## Lección 2 — Dónde se acumulan los stop loss

Regla práctica: **los stops viven justo al otro lado de los niveles obvios.** Mientras más obvio el nivel, más stops, más grande la piscina.

Los sitios más comunes:

| Nivel | Qué se acumula |
|---|---|
| Encima de un swing high (máximo de oscilación) | Stops de cortos + compras de ruptura |
| Debajo de un swing low (mínimo de oscilación) | Stops de largos + ventas de ruptura |
| Máximo / mínimo del día anterior (PDH / PDL) | Stops de todo el que operó ese día |
| Máximo / mínimo de la semana anterior | Piscina grande, de temporalidad mayor |
| Máximos / mínimos de sesión (Asia, Londres, Nueva York) | Stops de esa sesión |
| Números redondos (ej. oro en 2,400.00; NQ en 26,000) | Stops y órdenes límite por psicología del número "bonito" |
| Equal highs / equal lows | La piscina más densa de todas (Lección 3) |

### La pregunta que te tienes que hacer

No es "¿dónde pongo mi stop?" solamente. Es también:

> **"Si yo fuera la mayoría, ¿dónde estaría mi stop? Porque ahí es exactamente a donde el precio puede ir primero."**

Eso no significa que nunca uses stop — **sin stop no hay plan**, y tú ya sabes lo que cuesta operar sin él. Significa que entiendas que el nivel más obvio es también el nivel más cazado, y que una entrada pegada a ese nivel, sin confirmación, es la entrada más frágil.

---

## Lección 3 — Equal highs y equal lows: la piscina más obvia

**Definición:**
- **Equal highs (máximos iguales):** dos o más máximos en casi el mismo precio, uno al lado del otro o separados por unas velas.
- **Equal lows (mínimos iguales):** dos o más mínimos en casi el mismo precio.

No tienen que ser idénticos al tick. "Casi iguales" basta.

### ¿Por qué importan tanto?

Piensa como piensa la multitud:

1. El precio toca un nivel dos veces y rebota. La gente dice: "ahí hay resistencia fuerte" (o soporte fuerte).
2. Más gente vende ese techo (o compra ese suelo) porque "ya aguantó dos veces".
3. Todos ponen sus stops **justo al otro lado**, casi en el mismo sitio.
4. Resultado: una piscina **doble o triple** de concentrada.

En cristiano: **los equal highs/lows parecen una pared, pero por detrás de la pared hay una piscina llena de stops.** En ICT se les trata como uno de los imanes de liquidez más claros del gráfico — a veces se les llama "liquidez diseñada" (*engineered liquidity*) porque el nivel se ve tan limpio que parece hecho a propósito pa' que la gente ponga órdenes ahí.

### Ejemplo — Oro (GC)

El oro toca 2,385.50 dos veces en la sesión de Londres y rebota las dos veces. Se forman equal highs. Encima de 2,385.50 ahora descansan: los stops de todos los que vendieron ese doble techo + las compras de los que esperan la ruptura. Esa es una piscina grande de buy-side liquidity (siguiente lección). Si el precio vuelve, un pinchazo por encima de 2,385.50 activa todo eso de golpe.

### Error común

Ver equal highs y pensar "resistencia, vendo aquí con el stop pegadito encima". Ese stop pegadito es parte de la piscina. Si vas a usar el nivel, úsalo sabiendo que **el pinchazo por encima del nivel es el escenario normal**, no la excepción.

---

## Lección 4 — Buy-side liquidity (BSL): la liquidez de arriba

**Definición:** La *buy-side liquidity* (BSL) es el grupo de **órdenes de compra** que descansan **encima del precio**, principalmente encima de máximos visibles.

### ¿De qué está hecha?

De dos tipos de órdenes, y las dos son de **compra**:

1. **Stops de los que están cortos.** Vendieron más abajo; su stop loss es una orden de compra encima de un máximo.
2. **Compras de ruptura.** Traders que ponen su orden de compra justo encima del máximo esperando que la ruptura siga subiendo.

Por eso se llama "buy-side": cuando el precio llega ahí, lo que se activa son **compras**.

### Dónde vive la BSL

- Encima de swing highs.
- Encima de equal highs.
- Encima del máximo del día/semana anterior.
- Encima de máximos de sesión.

### Ejemplo — Nasdaq

El NQ marca un máximo en 25,940 y retrocede. Encima de 25,940 está la BSL. Si el precio regresa y pasa ese máximo, los stops de los cortos se disparan como compras y las órdenes de ruptura entran también. Todo ese flujo de compra es "combustible" que un vendedor grande puede usar pa' llenar su venta — o que simplemente empuja el precio más arriba si no hay vendedor. **La BSL describe qué órdenes se activan, no qué dirección viene después.** Eso lo decide el contexto.

---

## Lección 5 — Sell-side liquidity (SSL): la liquidez de abajo

**Definición:** La *sell-side liquidity* (SSL) es el espejo: el grupo de **órdenes de venta** que descansan **debajo del precio**, principalmente debajo de mínimos visibles.

### ¿De qué está hecha?

1. **Stops de los que están largos.** Compraron más arriba; su stop loss es una orden de venta debajo de un mínimo.
2. **Ventas de ruptura.** Traders que ponen su orden de venta justo debajo del mínimo esperando que la caída siga.

Cuando el precio llega ahí, lo que se activa son **ventas**.

### Dónde vive la SSL

- Debajo de swing lows.
- Debajo de equal lows.
- Debajo del mínimo del día/semana anterior.
- Debajo de mínimos de sesión.

### La foto completa

Memorízalo así, simple:

```
        BSL  →  compras esperando ENCIMA de los máximos
  ─ ─ ─ ─ ─ ─ ─ ─ ─  precio  ─ ─ ─ ─ ─ ─ ─ ─ ─
        SSL  →  ventas esperando DEBAJO de los mínimos
```

El precio, en la lectura ICT, pasa el día viajando entre esos dos lados: toma la piscina de un lado, y luego su próximo "destino probable" suele ser la piscina del otro lado. A ese destino ICT le llama el **draw on liquidity** (la liquidez que "atrae" al precio): la piscina significativa más cercana que todavía no ha sido tomada.

---

## Lección 6 — Inducement: la trampa antes del movimiento real

**Definición:** El *inducement* (IDM) es un **nivel pequeño y tentador que aparece ANTES de la zona o la piscina importante**, que "induce" a la gente a entrar temprano. Sus stops quedan justo detrás de ese nivel pequeño… y el precio suele ir a buscar esos stops primero, antes del movimiento real.

En boricua claro: **es el señuelo.** El anzuelo chiquito antes de la zona de verdad.

### Cómo se ve

1. Hay una zona o piscina importante que el precio probablemente va a visitar (un máximo/mínimo anterior, una zona de interés).
2. Antes de llegar ahí, el precio forma un **swing pequeño y obvio**: un mini máximo o mini mínimo de retroceso.
3. Ese swing se ve "perfecto" pa' entrar: es el primer nivel claro después de un cambio de dirección, el que todo el mundo ve.
4. La gente entra ahí y pone sus stops justo detrás de ese swing pequeño.
5. El precio barre ese swing pequeño (toma esos stops), y **después** hace el movimiento real hacia la zona importante.

### Dos formas típicas

- **Inducement alcista (trampa pa' los largos impacientes):** antes de una zona de compra importante, el precio deja un mini mínimo tentador. Los impacientes compran, su stop queda debajo del mini mínimo. El precio baja, barre ese mini mínimo, y luego sube de verdad desde la zona más profunda.
- **Inducement bajista:** espejo. Un mini máximo tentador antes de la zona importante; los impacientes venden (o compran la "ruptura"), el precio lo barre por encima, y luego cae de verdad.

### La lección práctica del inducement

**La primera entrada obvia suele ser la trampa.** Si un nivel se ve demasiado limpio, demasiado perfecto y demasiado temprano, pregúntate: "¿esto es la zona… o es el señuelo antes de la zona?" Muchos traders ICT no consideran válida una zona hasta que el inducement que tiene al frente **ya fue barrido**.

Ojo: "inducement" es una etiqueta de la comunidad ICT/SMC que se popularizó después de las enseñanzas originales de liquidez de Huddleston. Las fuentes no siempre lo definen igual de estricto. La versión más usada es esta: **el swing menor que está al frente de la piscina o zona mayor.**

---

## Lección 7 — Sweeps, grabs y stop hunts: cuando el precio toma la piscina

**Definición:** Un *liquidity sweep* (barrido de liquidez) es cuando el precio **pasa un nivel donde descansaba una piscina, activa esas órdenes, y luego NO se queda ahí: cierra de vuelta dentro del rango anterior y se aleja en la otra dirección.**

### Las piezas del sweep

1. Había una piscina identificable: un máximo/mínimo anterior, equal highs/lows, máximo del día, etc.
2. El precio **pincha** a través del nivel (la mecha pasa el nivel).
3. Los stops se activan — esa es la "toma" de liquidez.
4. La vela **cierra de vuelta del lado de adentro** del nivel.
5. Después viene el movimiento en la dirección contraria, idealmente con fuerza (desplazamiento).

### Los otros nombres (son casi lo mismo)

En internet vas a ver cuatro palabras pa' prácticamente la misma foto:

- **Liquidity sweep** — el término más usado hoy: pasar el nivel, tomar los stops, cerrar adentro.
- **Liquidity grab** — muchas fuentes lo usan como sinónimo; cuando alguien hace distinción, el *grab* es la versión más rápida y corta: un pinchazo rápido, a menudo a liquidez interna y cercana, que regresa enseguida.
- **Stop hunt / stop run** — los nombres viejos del mismo evento: "cacería de stops". Describen la misma foto, pero añaden la idea de intención ("alguien lo hizo a propósito"), y esa intención **no se puede probar desde un gráfico**.
- **Liquidity raid** — ver Lección 8.

**Regla de oro:** no pelees por la etiqueta. Lo que importa es la foto: **¿pasó el nivel, tomó las órdenes y cerró de vuelta adentro?** Si sí, hubo sweep, lo llames como lo llames.

### Ejemplo — Oro

El oro tiene equal lows en 2,371.00. En la apertura de Nueva York, una vela baja con mecha hasta 2,369.80 — barre los stops debajo de los equal lows — pero **cierra en 2,372.40, de vuelta encima del nivel**. Después el precio sube con velas de cuerpo grande. Eso es un sweep de sell-side liquidity: tomaron la piscina de abajo y el precio se fue al otro lado.

### Lo que un sweep NO es

Un sweep solo **no** te dice qué hacer. La foto completa que busca ICT es: piscina identificada **antes** → sweep → desplazamiento en la otra dirección (idealmente rompiendo estructura). Sin el paso 3, un pinchazo es solo un pinchazo; el gráfico está lleno de mechas que no significaron nada.

---

## Lección 8 — Liquidity raids: el asalto rápido a la piscina

**Definición:** Un *liquidity raid* (asalto de liquidez) es, en el uso original de ICT, **la corrida rápida del precio hacia un máximo o mínimo anterior pa' tomar las órdenes que descansan ahí**. Huddleston usa palabras como *run*, *raid* y *purge* pa' este evento: el precio "asalta" la piscina.

### Raid vs. sweep — la distinción honesta

Aquí las fuentes se cruzan, y es importante que lo sepas:

- En las enseñanzas originales de ICT, **raid / run / purge** son las palabras del propio Huddleston pa' "el precio fue a tomar esa liquidez".
- En el uso moderno de la comunidad, **sweep** se usa más pa' la foto completa con cierre de vuelta adentro, y **raid** muchas veces se usa como sinónimo, o pa' enfatizar la **velocidad y la violencia** del asalto: una corrida rápida, a menudo en apertura de sesión o con noticia, que entra a la piscina y sale.

Algunas fuentes también describen una variante más lenta del sweep (a veces llamada *liquidity grab* en ese sentido): el precio pasa el nivel, se queda unas velas del otro lado, y **después** revierte. La diferencia sigue siendo la misma al final: **termina cerrando de vuelta adentro y alejándose**, no aceptando precio del otro lado.

### Ejemplo — Nasdaq

8:30 a.m., sale un dato fuerte. En un minuto, el NQ se dispara 60 puntos, pasa el máximo del día anterior, activa todos los stops de arriba… y en los siguientes minutos está de vuelta debajo de ese máximo. Esa corrida violenta a tomar la piscina del máximo anterior es lo que ICT llamaría un raid sobre la buy-side liquidity. Si después cierra adentro y cae con desplazamiento, la foto completa es también un sweep. Las dos palabras pueden describir el mismo evento desde ángulos distintos: el raid nombra el asalto; el sweep nombra el asalto **con** el rechazo posterior.

---

## Lección 9 — Sweep vs. ruptura real: la diferencia que más dinero cuesta

Esta es la lección más importante del volumen, porque confundir estas dos cosas es carísimo: si tratas una ruptura real como sweep, te pones en contra de un tren; si tratas un sweep como ruptura, compras el techo o vendes el suelo justo antes del reverso.

### La regla central: manda el CIERRE, no la mecha

| Clave | Sweep (falsa ruptura) | Ruptura real (run / breakout) |
|---|---|---|
| **Cierre de la vela** | Cierra **de vuelta adentro** del nivel | Cierra **del otro lado** del nivel y se sostiene |
| **Velas siguientes** | Desplazamiento **alejándose** del nivel | Se mantienen del otro lado; el retest del nivel **aguanta** |
| **Estructura** | Rompe estructura en la dirección **contraria** (cambio de estructura) | La estructura **continúa** en la dirección de la ruptura |
| **Qué hicieron los stops** | Dieron contraparte pa' un movimiento contrario | Fueron combustible pa' que el movimiento siguiera |
| **Lectura** | La piscina fue tomada y rechazada | La piscina fue tomada y el precio **aceptó** el nuevo lado |

### Paso a paso pa' distinguirlos en vivo

1. **Marca el nivel antes.** Un máximo/mínimo claro, equal highs/lows, PDH/PDL. Si no estaba marcado, no lo analices a mitad de vela con la emoción encima.
2. **No juzgues la mecha.** Mientras la vela está viva, sweep y ruptura se ven **idénticos**. Las dos empiezan con el precio pasando el nivel.
3. **Espera el cierre.** ¿Cerró adentro o cerró afuera? Esa es la primera respuesta.
4. **Mira lo que sigue.** ¿Hay desplazamiento alejándose (sweep) o aceptación y retest que aguanta (ruptura)?
5. **Acepta la incertidumbre.** A veces necesitas 2–3 velas pa' saberlo. **No saber todavía también es una respuesta válida**, y quedarse fuera mientras tanto es una decisión profesional, no cobardía.

### Ejemplo comparado — mismo nivel, dos historias (NQ)

Nivel: máximos iguales en 25,940.

- **Historia A (sweep):** Una vela de 5 minutos pincha hasta 25,952, pero cierra en 25,931, debajo del nivel. La siguiente vela cae con cuerpo grande y rompe el mínimo reciente. → Sweep de BSL. La piscina de arriba fue tomada y el precio se fue pa'l otro lado.
- **Historia B (ruptura):** Una vela cierra en 25,958, encima del nivel. La siguiente retrocede a 25,942, aguanta encima de 25,940 y vuelve a subir. → Ruptura real. El nivel viejo ahora actúa como piso.

Fíjate: en las dos historias la mecha pasó 25,940. **La diferencia no fue el pinchazo. Fue el cierre y lo que pasó después.**

### Nota honesta sobre "manipulación"

Vas a oír que todo esto es "manipulación de los institucionales". Ten cuidado con esa palabra. Que los stops se acumulan en niveles obvios y que al activarse mueven el precio es un mecanismo real y documentado del mercado. Que cada sweep sea un plan malvado dirigido a ti personalmente **no** está probado y pensarlo así alimenta la paranoia y el revenge trading. Usa el mapa de liquidez como lo que es: **una lectura de probabilidades sobre dónde están las órdenes y qué foto se está formando.** Tu trabajo no es adivinar intenciones; es esperar la confirmación (cierre + desplazamiento) y proteger tu capital según tu plan.

---

## Resumen del Volumen 5 (en 6 líneas)

1. Liquidez ICT = órdenes en espera (stops y entradas) acumuladas en niveles obvios.
2. Donde se juntan muchas, hay un **pool**: encima de máximos y debajo de mínimos.
3. **Equal highs/lows** = la piscina más densa, porque todo el mundo pone el stop en el mismo sitio.
4. **BSL** = compras esperando encima de los máximos. **SSL** = ventas esperando debajo de los mínimos.
5. **Inducement** = el swing chiquito y tentador antes de la zona real; sus stops suelen ser barridos primero.
6. **Sweep/grab/raid/stop hunt** = el precio toma la piscina y cierra de vuelta adentro; en una **ruptura real** cierra afuera, se sostiene y continúa. **Manda el cierre, no la mecha.**

---

## ✍️ TU ESPACIO DE ESTUDIO

**1. Explica con tus palabras qué es un liquidity pool. Sin copiar la definición.**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**2. Piensa en el último trade donde te barrieron el stop. ¿Dónde estaba tu stop? ¿Era un nivel obvio? ¿Qué piscina formabas parte de ser?**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**3. Dibuja (describe con palabras) un ejemplo de equal highs en el oro y escribe qué órdenes descansan encima de ese nivel.**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**4. ¿Cuál es la diferencia entre BSL y SSL? Escríbela como si se la explicaras a un pana que nunca ha oído ICT.**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**5. Describe una vez que entraste en la "primera entrada obvia" y te salió mal. ¿Pudo haber sido inducement? ¿Qué estaba más allá de ese nivel?**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**6. Escribe tu regla personal, con tus palabras, pa' distinguir un sweep de una ruptura real antes de tomar cualquier decisión.**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**7. Marca tarea práctica: en tu próximo repaso de gráfico (sin operar), identifica 3 piscinas en el NQ o en el oro y anota si el precio las tomó con sweep o con ruptura. Fecha y nivel:**

- Ejemplo 1: _______________________________________________________________
- Ejemplo 2: _______________________________________________________________
- Ejemplo 3: _______________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

**1. (Selección múltiple)** En ICT, "liquidez" se refiere principalmente a:
- a) El volumen total del día
- b) Las órdenes en espera (stops y entradas) acumuladas en niveles de precio
- c) El dinero en efectivo de tu cuenta
- d) La velocidad de ejecución de tu broker

**2. (Selección múltiple)** La buy-side liquidity (BSL) está hecha de:
- a) Stops de largos y ventas de ruptura
- b) Solo órdenes límite de bancos
- c) Stops de cortos (que son compras) y órdenes de compra por ruptura, encima de máximos
- d) Ventas en corto nuevas debajo de mínimos

**3. (Respuesta corta)** ¿Por qué los equal highs forman una piscina más grande que un máximo solitario?

__________________________________________________________________________

**4. (Selección múltiple)** La sell-side liquidity (SSL) se encuentra típicamente:
- a) Encima de equal highs
- b) En el medio del rango
- c) Debajo de swing lows y equal lows
- d) Solo en números redondos

**5. (Respuesta corta)** ¿Qué es el inducement y por qué es una trampa pa'l trader impaciente?

__________________________________________________________________________

__________________________________________________________________________

**6. (Selección múltiple)** Un liquidity sweep se confirma mejor cuando:
- a) La mecha pasa el nivel, sin importar el cierre
- b) El precio pasa el nivel, activa las órdenes y cierra de vuelta dentro del rango
- c) El volumen sube un poco
- d) La vela es verde

**7. (Respuesta corta)** "Stop hunt", "liquidity grab" y "liquidity raid" — ¿en qué se parecen y qué cuidado hay que tener con la palabra "cacería"?

__________________________________________________________________________

__________________________________________________________________________

**8. (Selección múltiple)** El precio cierra **encima** de los equal highs, el retest aguanta encima del nivel y el precio sigue subiendo. Eso es:
- a) Un sweep de BSL
- b) Inducement
- c) Una ruptura real (run/breakout)
- d) Un liquidity raid fallido

**9. (Respuesta corta)** ¿Cuál es la regla central pa' distinguir un sweep de una ruptura real, y por qué no debes juzgar durante la vela?

__________________________________________________________________________

__________________________________________________________________________

**10. (Selección múltiple)** El "draw on liquidity" es:
- a) El stop loss ideal de tu trade
- b) La piscina significativa más cercana que el precio probablemente busca y aún no ha tomado
- c) El balance que retiras del broker
- d) Una vela de rechazo

---
---

## ⚠️ CLAVE DE RESPUESTAS — no mires hasta terminar

**1. b)** En ICT, liquidez = órdenes descansando en un precio: stop loss, entradas por ruptura y cierres. No es el volumen ya ejecutado ni tu balance.

**2. c)** Encima de un máximo descansan los stops de los que están cortos (son órdenes de compra) y las compras de los que esperan la ruptura. Al activarse, todo es flujo de compra: por eso "buy-side".

**3.** Porque el nivel aguantó dos (o más) veces, más traders lo usan pa' entrar y **todos ponen su stop casi en el mismo sitio, justo al otro lado**. La concentración de órdenes es mayor que tras un solo máximo, así que la piscina es más densa.

**4. c)** La SSL son órdenes de venta esperando debajo de mínimos visibles: stops de largos y ventas de ruptura, debajo de swing lows, equal lows, mínimos del día/semana y de sesión.

**5.** El inducement es el swing pequeño y obvio que aparece **antes** de la zona o piscina importante. Tienta a entrar temprano; esos traders ponen su stop justo detrás del swing pequeño, y el precio suele barrer ese stop primero y después hacer el movimiento real desde la zona verdadera. La trampa es la impaciencia: la primera entrada "perfecta" suele ser el señuelo.

**6. b)** La foto del sweep es: paso del nivel + activación de las órdenes + **cierre de vuelta dentro del rango** (y luego alejamiento). La mecha sola no confirma nada.

**7.** Se parecen en que describen el mismo evento observable: el precio pasa un nivel con órdenes acumuladas, las activa y no se sostiene del otro lado. El cuidado: "cacería" sugiere intención deliberada contra ti, y eso no se puede probar desde un gráfico. Lo verificable es el mecanismo (stops acumulados que se activan), no la intención.

**8. c)** Cierre del otro lado + retest que aguanta + continuación = ruptura real. En un sweep el cierre hubiera sido de vuelta adentro, con desplazamiento contrario.

**9.** La regla: **manda el cierre, no la mecha.** Sweep = cierra adentro y se aleja en contra; ruptura = cierra afuera, se sostiene y continúa. No se juzga durante la vela porque al principio las dos fotos son idénticas: ambas empiezan pasando el nivel. Solo el cierre y las velas siguientes las separan.

**10. b)** El draw on liquidity es la piscina significativa más cercana que aún no ha sido tomada y hacia la que el precio probablemente se dirige. Es tu forma de responder "¿hacia dónde es más probable que vaya?" sin inventar.

---

*Fin del Volumen 5 — Grado 5. Siguiente: Volumen 6, ICT básico: Fair Value Gap, Order Blocks, Breaker, Mitigation y Rejection Blocks.*

*Fuentes consultadas pa' contrastar definiciones: The Inner Circle Traders (theinnercircletraders.com), ICTTraders (icttraders.net), FundedEnigma ICT Decoded, OrderBlock.net, TradingDocs ICT Liquidity Guide, LuxAlgo Library, Equiti SMC Guide. Las definiciones de este volumen siguen el uso más aceptado de la metodología ICT de Michael J. Huddleston; donde las fuentes difieren (grab/raid/sweep), se dice explícitamente.*

════════════════════════════════════════
