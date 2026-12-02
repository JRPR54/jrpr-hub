# VOLUMEN 3 — GRADO 3
# Qué mueve el precio de verdad

> **Guía de Lenguaje de Trading — JRPR**
> Para: Javibi · Mercados: Nasdaq (NQ / MNQ) y Oro (GC)
>
> ⚠️ **Todo esto es educativo.** Nada aquí es una señal, una recomendación ni una promesa de ganancias. Entender qué mueve el precio no garantiza resultados: te ayuda a no operar a ciegas y a proteger tu capital.

---

## Cómo usar este volumen

Lee una lección a la vez. No tienes que terminarlo en un día.

Al final de cada lección hay una idea corta pa' quedarte con ella. Al final del volumen tienes tu espacio de estudio y un examen. Haz el examen **sin mirar** las lecciones, y revisa la clave solo cuando termines.

**La idea central de todo el volumen, en una frase:**

> El precio no se mueve por las líneas del gráfico. Se mueve porque hay órdenes reales de compra y venta, y porque a veces llega información nueva que cambia lo que la gente espera de la economía.

---

## Lección 1 — El precio es una subasta, no un dibujo

### En cristiano

El mercado es una subasta que nunca para.

- Hay gente dispuesta a comprar a cierto precio.
- Hay gente dispuesta a vender a cierto precio.
- Cuando un comprador y un vendedor se ponen de acuerdo, se hace una operación. Ese es el último precio que ves en pantalla.

El precio cambia cuando ese acuerdo cambia.

### El error más común

Mucha gente dice: *"el precio subió porque hay más compradores que vendedores."*

Eso no es exacto. **En cada operación hay siempre un comprador Y un vendedor.** Si nadie vende, nadie puede comprar.

Lo que cambia no es la cantidad de personas. Lo que cambia es **la prisa**:

- Si los compradores tienen prisa, aceptan pagar más caro. El precio sube.
- Si los vendedores tienen prisa, aceptan vender más barato. El precio baja.
- Si nadie tiene prisa, el precio se queda dando vueltas en el mismo sitio.

### Ejemplo con el Nasdaq (NQ)

Imagina el NQ en 26,000 (número de ejemplo, no un precio real de hoy).

- Sale una noticia buena pa' las tecnológicas.
- Los compradores no quieren esperar: compran "a mercado", al precio que haya.
- Los vendedores ven esa prisa y suben lo que piden.
- Resultado: cada operación se cierra un poco más arriba que la anterior. En el gráfico eso se ve como una vela verde grande.

No subió por magia. Subió porque alguien estuvo dispuesto a pagar más, una y otra vez.

> **Pa' quedarte con esto:** Pregúntate siempre *"¿quién tiene prisa aquí, el que compra o el que vende?"* Esa prisa es el movimiento.

---

## Lección 2 — Oferta y demanda real: órdenes pasivas y órdenes agresivas

### Las dos formas de participar

**1. Orden pasiva (limitada / limit)**
Dejas tu orden esperando en un precio. Ejemplo: *"compro NQ si baja a este nivel."*
Tu orden se queda visible en el libro de órdenes, esperando que alguien venga a ella.

- Las órdenes de compra esperando abajo forman el **bid**.
- Las órdenes de venta esperando arriba forman el **ask** u oferta.
- La diferencia entre el mejor bid y el mejor ask se llama **spread**. Spread estrecho = mercado activo y barato de operar. Spread ancho = mercado flojo o nervioso.

**2. Orden agresiva (a mercado / market)**
No esperas. Aceptas el precio que hay ahora mismo. Eres tú el que cruza el spread.

### Quién mueve el precio

Aquí está la clave que casi nadie explica simple:

- Las órdenes **pasivas** no mueven el precio. Son la pared.
- Las órdenes **agresivas** son las que empujan contra la pared.

El precio se mueve cuando la agresión **se acaba la liquidez de un nivel** y tiene que ir al siguiente nivel. Y al siguiente. Por eso a veces el precio "salta" varios puntos en un segundo: entre un nivel y otro había poco esperando.

### Ejemplo con el oro (GC)

El oro está tranquilo. Hay muchas órdenes pasivas esperando arriba y abajo.

De momento sale un dato de inflación alto (eso lo ves en la Lección 8). Entran vendedores agresivos con tamaño. Se comen todas las compras que esperaban en un nivel, bajan al siguiente, y al siguiente. En el gráfico: vela roja larga en segundos.

No fue "el gráfico". Fueron órdenes reales chocando contra órdenes reales.

> **Pa' quedarte con esto:** Pasivo = espera y da precio. Agresivo = tiene prisa y mueve el precio.

---

## Lección 3 — Liquidez: qué es de verdad

### Definición simple

**Liquidez es la facilidad de comprar o vender una cantidad sin mover mucho el precio tú mismo.**

- Mercado **líquido**: hay mucha gente y muchas órdenes. Puedes entrar y salir rápido, con spread estrecho y poco deslizamiento.
- Mercado **ilíquido** (flojo): hay poca gente. Una orden mediana mueve el precio, el spread se abre y tu ejecución puede salir lejos de donde esperabas.

El NQ y el GC son, en horario activo, dos de los futuros más líquidos del mundo porque se negocian en una bolsa centralizada (CME). Pero **no son líquidos a todas horas por igual**. Eso lo ves en la Lección 5.

### Liquidez tiene dos significados — no los mezcles

Aquí se confunde mucha gente, porque en redes se usa la misma palabra pa' dos cosas:

**Significado A — Liquidez del mercado (la definición clásica)**
La profundidad real: cuántas órdenes hay esperando, qué tan estrecho es el spread, qué tan fácil ejecutas. Esto es un hecho medible.

**Significado B — "Liquidez" como zona de stops (el uso de SMC/ICT)**
En el lenguaje de Smart Money Concepts, "liquidez" también se usa pa' nombrar **bolsas de órdenes pendientes acumuladas** en sitios obvios: stops y órdenes de ruptura. Ejemplo: por encima de un máximo viejo hay stops de los que están cortos y buy stops de los que esperan la ruptura. A eso le llaman *buy-side liquidity*. Por debajo de un mínimo viejo, *sell-side liquidity*.

Las dos ideas se conectan (en esos niveles sí suele haber muchas órdenes), pero **no son lo mismo**. Cuando alguien en un video diga "van a buscar la liquidez", pregúntate: ¿habla de profundidad real o de una zona de stops?

### Cómo se "ve" la liquidez

No hay un solo número. Se lee combinando pistas:

1. **El spread** — estrecho y estable = liquidez abundante.
2. **La profundidad (DOM / libro de órdenes / Bookmap)** — cuántos contratos esperan en cada nivel.
3. **El volumen** — cuánto se está negociando de verdad (Lección 5).
4. **La hora** — la apertura de Nueva York concentra mucho más volumen que la madrugada.

> **Pa' quedarte con esto:** Liquidez = qué tan fácil entras y sales sin mover el precio. Y en lenguaje SMC, también = dónde se acumulan los stops.

---

## Lección 4 — Por qué el precio busca liquidez (y por qué barre los stops)

### El problema de los grandes

Un fondo grande no puede comprar miles de contratos "a mercado" de golpe sin disparar el precio en su contra. Necesita **contraparte**: mucha gente vendiendo a la vez pa' poder comprar su tamaño sin pagarlo todo carísimo.

¿Dónde hay contraparte garantizada? Donde hay órdenes que se ejecutan **sí o sí, automáticamente**:

- Los **stop-loss**: si el precio toca el stop de un largo, ese largo vende a mercado automáticamente.
- Los **buy stops / sell stops de ruptura**: se activan solos al romperse un nivel.

### Dónde se acumulan esas bolsas

La liquidez (en el sentido B) no se reparte pareja. Se apila en sitios que **todo el mundo ve**:

- Máximos y mínimos previos (del día, de la sesión anterior, de la semana).
- **Máximos iguales (equal highs)** y **mínimos iguales (equal lows)**: dos toques casi al mismo precio = una fila de stops esperando encima o debajo.
- Números redondos (ejemplo: 26,000 en NQ, o un nivel redondo en oro).
- Máximos/mínimos de Asia y de Londres cuando abre Nueva York.

### La barrida (sweep / liquidity grab)

Secuencia típica, paso a paso:

1. El precio lleva rato respetando un mínimo obvio. Todo el mundo ve ese mínimo.
2. Debajo de ese mínimo hay stops de largos y sell stops de ruptura.
3. El precio baja un poco **más allá** del mínimo. Saltan todos esos stops: eso es venta agresiva automática.
4. Esa venta es justo la contraparte que un comprador grande necesitaba.
5. Si después de barrer el precio **regresa rápido y con fuerza** hacia arriba, mucha gente lo lee como una barrida: fueron a buscar las órdenes y se devolvieron.
6. Si en cambio **sigue bajando con fuerza y se queda abajo**, no fue barrida: fue una ruptura de verdad (eso conecta con estructura, Volumen 4).

⚠️ **Cuidado con la conspiración:** esto no significa que "el mercado te persigue a ti" ni que haya alguien mirando tu stop personal. Es mecánica de ejecución: los niveles obvios concentran órdenes de miles de personas a la vez. Tu stop muere porque estaba **en la fila obvia**, no porque te eligieron a ti.

### Ejemplo en oro

El oro marca dos mínimos casi iguales en la sesión de Londres. Debajo hay sell-side liquidity. Abre Nueva York, el precio pincha debajo de esos mínimos, activa los stops… y si el contexto era alcista, puede rebotar fuerte. Si el contexto era bajista y hay noticia en contra, puede seguir cayendo. **La barrida sola no te dice la dirección: el contexto manda.**

> **Pa' quedarte con esto:** El precio tiende a visitar los niveles obvios porque ahí hay órdenes. Poner el stop exactamente donde lo pone todo el mundo es estar en la fila que más se barre.

---

## Lección 5 — Volumen: qué mide y qué NO mide

### Definición simple

**Volumen = cuántos contratos cambiaron de manos en un período.**

- Vela de 1 minuto con volumen alto = en ese minuto se negoció mucho.
- Vela con volumen bajo = se negoció poco.

En futuros esto es un dato sólido, porque todo el NQ y todo el GC pasan por la misma bolsa (CME). No es un estimado de un broker: es el conteo real del mercado.

### Qué SÍ te dice el volumen

1. **Participación:** ¿hay gente de verdad detrás de este movimiento o son cuatro gatos?
2. **Interés en un nivel:** un nivel donde se negoció muchísimo (lo que en Volume Profile se marca como POC, el precio con más volumen) fue un precio "aceptado" por el mercado.
3. **Confirmación o sospecha:** un rompimiento con volumen fuerte tiene más participación que uno con volumen flojo. No lo garantiza, pero no es lo mismo.
4. **La hora del día:** el volumen tiene un ritmo. Sube fuerte en la apertura de Nueva York (9:30 a.m. ET) y en datos de las 8:30 a.m. ET, y cae mucho en horas muertas.

### Qué NO te dice el volumen

- **No te dice la dirección que viene.** Volumen alto hay tanto en subidas como en caídas y en barridas que se devuelven.
- **No distingue solo "compradores vs vendedores" como dos equipos separados.** Cada contrato negociado tiene comprador y vendedor a la vez. Lo que se puede estimar con herramientas de flujo (como Bookmap o el footprint) es quién fue el **agresivo** en cada operación, no un conteo de "bandos".
- **Volumen alto no es igual a "sigue en esa dirección".** A veces el volumen más alto del día aparece justo en el momento en que un movimiento se agota, porque ahí chocaron compradores y vendedores con todo.

### Vacíos de liquidez

Cuando el precio cruza una zona **muy rápido**, deja una zona donde se negoció poco: un "vacío". Cuando el precio vuelve a entrar en un vacío, suele cruzarlo rápido otra vez, porque hay pocas órdenes esperando ahí. Por eso algunos movimientos se sienten como si "no hubiera freno".

> **Pa' quedarte con esto:** Volumen = participación real. Te dice cuánta gente jugó, no quién va a ganar.

---

## Lección 6 — Las sesiones: no todas las horas valen lo mismo

El NQ y el GC negocian casi todo el día en CME Globex, pero el comportamiento cambia por sesión:

| Sesión (hora ET, aprox.) | Carácter típico |
|---|---|
| **Asia** (noche) | Más lento, rangos más estrechos, menos volumen en NQ. El oro se mueve, pero con menos fuerza que en NY. |
| **Londres** (madrugada–mañana) | Sube el volumen, sobre todo en oro. Se forman niveles que NY después visita. |
| **Nueva York** (8:30 a.m. datos · 9:30 a.m. apertura cash) | La sesión principal pa' NQ y GC: más volumen, movimientos más limpios y también las noticias grandes. |
| **Tarde de NY** (después del mediodía) | El volumen baja poco a poco; cerca del cierre puede haber movimientos de ajuste. |

**Por qué te importa:**

- Los máximos y mínimos de Asia y Londres quedan marcados como bolsas de liquidez que Nueva York a menudo visita.
- Operar NQ en hora muerta con spread más ancho y poco volumen es pagar más por un movimiento peor. La hora es parte del riesgo.

> **Pa' quedarte con esto:** Marca los máximos/mínimos de Asia y Londres. Son niveles que NY tiene en la mira, y opera donde hay volumen real.

---

## Lección 7 — La Fed y las tasas de interés: el motor macro más grande

### Qué es la Fed, en cristiano

La **Reserva Federal (Fed)** es el banco central de Estados Unidos. Su comité que decide las tasas se llama **FOMC**. Se reúne **8 veces al año** en reuniones programadas.

La Fed tiene un doble mandato del Congreso: **empleo máximo y precios estables**. Su meta de inflación de largo plazo es **2%**, medida principalmente con el índice **PCE** (no con el CPI, aunque el CPI mueve mucho el mercado — Lección 8).

### Qué es la tasa de fondos federales

Es la tasa de interés de referencia de cortísimo plazo entre bancos. La Fed fija un **rango objetivo** pa' ella. Cuando escuchas "la Fed subió las tasas", hablan de ese rango.

Esa tasa es como la raíz de un árbol: de ahí salen, directa o indirectamente, las tasas de tarjetas, préstamos, hipotecas y los rendimientos (yields) de los bonos del Tesoro.

### La cadena de transmisión — apréndetela en orden

Esta cadena explica casi todo movimiento macro grande:

**Dato económico → Expectativas de lo que hará la Fed → Rendimientos de los bonos (yields) → Dólar (DXY) → Nasdaq y Oro**

Fíjate: el mercado casi nunca reacciona solo a la decisión del día. Reacciona a **cómo cambia lo que espera de las próximas decisiones**.

### Por qué las tasas altas le duelen al Nasdaq

1. Las empresas de tecnología valen mucho por las ganancias que se esperan **en el futuro**.
2. Cuando las tasas/yields suben, ese dinero futuro "vale menos hoy" (se descuenta a una tasa mayor) y pedir prestado sale más caro.
3. Resultado típico: presión bajista en el Nasdaq, que es el índice más sensible a tasas entre los grandes.
4. Al revés: si el mercado espera **recortes** de tasas, los yields bajan y el Nasdaq suele respirar.

Esto es una **tendencia general, no una ley**. El Nasdaq puede subir con tasas altas si las ganancias de las empresas vienen brutales. Contexto, siempre.

### Por qué las tasas y el dólar le pegan al oro

El oro no paga intereses ni dividendos. Por eso compite contra los bonos:

- **Yields reales altos** (rendimiento de bonos menos inflación): tener bonos paga bien sin riesgo → el oro se hace menos atractivo → presión bajista típica.
- **Yields reales bajos o cayendo**: el bono paga poco → el oro compite mejor → apoyo típico al oro.
- **Dólar fuerte (DXY subiendo)**: el oro se cotiza en dólares, así que pa' compradores de otros países sale más caro → presión típica a la baja.
- **Dólar débil**: lo contrario.

Y hay un factor extra del oro: en momentos de miedo, crisis o desconfianza, mucha gente lo compra como **refugio**, aunque las tasas no ayuden. Por eso el oro a veces sube "contra" la cadena. No es que la cadena falle: es que entró otro motor.

### Hawkish y dovish — dos palabras que vas a oír siempre

- **Hawkish** = la Fed suena dura: preocupada por la inflación, dispuesta a mantener tasas altas o subirlas. Típico efecto: yields y dólar arriba; Nasdaq y oro bajo presión.
- **Dovish** = la Fed suena suave: más preocupada por el empleo o el crecimiento, abierta a recortar. Típico efecto contrario.

El día del FOMC hay **dos eventos en uno**:
1. **2:00 p.m. ET** — el comunicado y la decisión de tasas.
2. **2:30 p.m. ET** — la conferencia de prensa del presidente de la Fed. Muchas veces el movimiento grande viene aquí, por **una frase** que cambia las expectativas.

> **Pa' quedarte con esto:** No operes la tasa de hoy; entiende que el mercado se mueve por lo que espera de la Fed mañana. Cadena: dato → expectativa Fed → yields → dólar → NQ y oro.

---

## Lección 8 — CPI: el dato de inflación

### Qué es

El **CPI (Consumer Price Index / Índice de Precios al Consumidor)** mide cuánto cambió, en promedio, el precio de una canasta de bienes y servicios que pagan los hogares urbanos en EE. UU.: comida, renta/vivienda, gasolina, carros, servicios, etc.

- Lo publica el **BLS (Bureau of Labor Statistics)**.
- Sale **una vez al mes**.
- Hora habitual: **8:30 a.m. ET**.
- Se reporta en cambio mensual (MoM) y cambio de 12 meses (YoY).

### Headline vs. Core — la distinción que importa

- **Headline CPI**: todo, incluyendo comida y energía.
- **Core CPI (subyacente)**: **excluye comida y energía**, porque esos precios brincan mucho por clima, guerras o cosechas y hacen ruido. El mercado y la Fed miran mucho el core pa' ver la inflación "de fondo": vivienda, servicios, salud.

### Por qué mueve tanto al Nasdaq y al oro

El CPI no mueve el mercado porque sí. Lo mueve **por la cadena de la Lección 7**:

1. **CPI más alto de lo esperado** → el mercado piensa: "la Fed no puede recortar, o incluso podría subir" → yields suben, dólar sube → **Nasdaq bajo presión, oro bajo presión** (reacción típica inicial).
2. **CPI más bajo de lo esperado** → "la Fed tiene espacio pa' recortar" → yields bajan, dólar baja → **Nasdaq respira, oro se apoya** (reacción típica inicial).

⚠️ **La palabra clave es "esperado".** El mercado compara el dato contra el **consenso** (lo que los economistas pronosticaban). Un CPI de un nivel que en otro mes sería normal puede explotar el mercado si nadie lo esperaba. **No importa solo el número: importa la sorpresa.**

⚠️ Y ojo: la reacción típica **no siempre se queda**. A veces el primer movimiento se devuelve en minutos cuando el mercado lee los detalles (ejemplo: todo el aumento vino de un solo componente). Por eso la primera vela del dato es la más peligrosa pa' entrar impulsivo.

### Nota honesta: CPI vs. PCE

La meta oficial de 2% de la Fed se define con el **PCE**, que publica otra agencia (BEA) y cubre el gasto de forma más amplia. El CPI sale antes y suele mover más el mercado el día que sale, pero no confundas "el que más mueve hoy" con "el que la Fed usa pa' su meta". Son dos medidores de la misma enfermedad.

> **Pa' quedarte con esto:** CPI = termómetro de inflación. Lo que mueve el precio es la sorpresa contra el consenso, a través de lo que el mercado cree que hará la Fed.

---

## Lección 9 — NFP y el empleo: el otro dato gigante

### Qué es el NFP

El **NFP (Nonfarm Payrolls)** es el número principal del informe mensual de empleo de EE. UU.: cuántos empleos de nómina se crearon o se perdieron en el mes, **fuera del sector agrícola** (de ahí "nonfarm").

- Lo publica el **BLS** en el informe llamado *Employment Situation*.
- Sale **mensual**, usualmente el **primer viernes del mes**.
- Hora habitual: **8:30 a.m. ET**.
- No viene solo. El mismo informe trae:
  - **Tasa de desempleo** (qué % de la fuerza laboral busca trabajo y no tiene).
  - **Ganancias promedio por hora** (salarios — importante porque salarios subiendo fuerte pueden alimentar inflación).

⚠️ Dato de oficio: el NFP se **revisa** en los dos meses siguientes. El número que ves el viernes no es la última palabra; las revisiones a veces cambian el panorama y también mueven el mercado.

### Por qué mueve al Nasdaq y al oro

Otra vez la cadena, pero ahora por el lado del empleo (el otro mandato de la Fed):

- **Empleo muy fuerte + salarios calientes** → "la economía aguanta, la Fed no tiene prisa en recortar (y la inflación puede quedarse)" → yields/dólar arriba → presión típica en Nasdaq y oro.
- **Empleo débil** → "la Fed puede necesitar recortar pa' ayudar" → yields/dólar abajo → apoyo típico a Nasdaq y oro…

…**pero cuidado con el matiz**: si el empleo viene débil porque la economía se está cayendo de verdad, el miedo a una recesión puede tumbar al Nasdaq aunque las tasas bajen. El mismo dato puede leerse de dos maneras según el contexto:

- *"Dato malo = recortes vienen = bueno pa' acciones"* (lectura de tasas)
- *"Dato malo = recesión viene = malo pa' acciones"* (lectura de crecimiento)

¿Cuál lectura manda? Depende del momento del ciclo y de qué le preocupa más al mercado ese mes: la inflación o el crecimiento. **Por eso dos NFP parecidos pueden producir reacciones opuestas en meses distintos.** No es que el mercado sea loco: es que cambió la pregunta que se estaba haciendo.

> **Pa' quedarte con esto:** NFP = pulso del empleo. Se lee junto al desempleo y los salarios, y su efecto pasa por la Fed. Y el contexto decide si "malo" se lee como bueno o como malo.

---

## Lección 10 — El calendario económico y las ventanas de riesgo

### Qué es el calendario económico

Es la agenda pública de todos los datos y eventos programados: qué sale, qué día, a qué hora, qué se esperaba (consenso/previo) y, cuando sale, el número real.

Fuentes conocidas: Forex Factory, Investing.com, Trading Economics, y las fuentes oficiales (BLS, Fed, BEA). **Verifica siempre la hora en tu zona horaria (ET pa' ti en Florida)**: un calendario mal configurado te pone el dato una hora tarde, y eso cuesta dinero.

### Cómo se lee un evento en el calendario

Cada evento trae, en general:

- **Hora exacta** de publicación.
- **Impacto** estimado (alto / medio / bajo — en muchos calendarios, carpetas rojas = alto).
- **Forecast / consenso**: lo esperado.
- **Previous**: el dato anterior.
- **Actual**: el número real, cuando sale.

Los eventos de **alto impacto en USD** que más te importan operando NQ y GC: **FOMC (decisión + conferencia), CPI, NFP, PCE, y discursos importantes de la Fed**. Hay otros (ventas al detal, PMI/ISM, PIB/GDP), pero empieza dominando esos.

### Las ventanas de riesgo — tu regla de protección

Alrededor de una noticia de alto impacto pasa esto, todo a la vez:

- El **spread se abre** (operar cuesta más).
- Hay **deslizamiento (slippage)**: tu orden puede ejecutarse lejos del precio que viste.
- Un stop puede **saltar con hueco**: se ejecuta peor de lo planeado.
- El precio puede barrer **pa' los dos lados en segundos** antes de elegir dirección.

Por eso muchos traders — y muchas firmas de fondeo con reglas estrictas — usan una **ventana sin operar** alrededor del dato. Como guía educativa general, la práctica común que ya usas en tu Radar es:

> **Ventana de cuidado: 15–30 minutos antes y 15–30 minutos después de una noticia Medium/High.**
> En FOMC, la ventana cubre también la conferencia de prensa (2:30 p.m. ET), no solo el comunicado de las 2:00 p.m.

Dentro de la ventana, tus opciones sanas son: estar fuera, reducir tamaño si tu plan y tus reglas de fondeo lo permiten, o esperar a que el precio forme estructura nueva **después** del dato (eso es Volumen 4). Lo que no es sano: entrar en la primera vela del dato por FOMO.

⚠️ Si operas con una cuenta de fondeo, **las reglas de esa firma sobre noticias mandan sobre cualquier guía**. Algunas restringen operar alrededor de datos de alto impacto. Lee tus reglas antes, no después.

### Tu rutina de 3 pasos con el calendario

1. **En la mañana (o la noche antes):** mira qué datos de alto impacto en USD salen hoy y a qué hora ET. Anótalos.
2. **Antes de operar:** si estás dentro de una ventana de riesgo, no hay setup que valga más que tu cuenta. Espera.
3. **Después del dato:** deja que pase la primera explosión, mira si la reacción se sostiene o se devuelve, y lee el mercado con estructura (Volumen 4), no con adrenalina.

> **Pa' quedarte con esto:** El calendario no es pa' adivinar el dato. Es pa' saber **a qué hora NO debes estar expuesto sin plan**.

---

## Resumen del Volumen 3 en 8 frases

1. El precio es una subasta: se mueve por la prisa de compradores o vendedores agresivos, no porque haya "más" de un bando.
2. Las órdenes pasivas forman la pared (bid/ask); las agresivas la empujan y mueven el precio.
3. Liquidez = facilidad de entrar/salir sin mover el precio; en lenguaje SMC, también = bolsas de stops en niveles obvios.
4. El precio visita los niveles obvios porque ahí hay contraparte: stops y órdenes de ruptura.
5. El volumen mide participación real, no dirección futura.
6. No todas las horas son iguales: Nueva York concentra el volumen; Asia y Londres dejan niveles que NY visita.
7. La cadena macro es: dato → expectativa de la Fed → yields → dólar → Nasdaq y oro.
8. CPI (inflación, BLS, 8:30 a.m. ET) y NFP (empleo, BLS, primer viernes, 8:30 a.m. ET) mueven por la **sorpresa contra el consenso**, y el calendario con ventanas de 15–30 min es tu protección.

---

## ✍️ TU ESPACIO DE ESTUDIO

Escribe con tus palabras. Si no lo puedes explicar simple, todavía no es tuyo.

**1. Explica la subasta con un ejemplo de tu vida (una fila, una venta, lo que sea):**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**2. ¿Cuál es la diferencia entre una orden pasiva y una agresiva? ¿Cuál de las dos mueve el precio y por qué?**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**3. Explica los DOS significados de "liquidez" sin mirar la Lección 3:**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**4. Piensa en una vez que tu stop saltó y el precio se devolvió. Con lo de la Lección 4, ¿qué crees que pasó de verdad?**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**5. Escribe la cadena macro completa, de memoria, y explica cada flecha:**

Dato → ____________ → ____________ → ____________ → NQ / Oro

________________________________________________________________________

________________________________________________________________________

**6. CPI alto de lo esperado: escribe la reacción típica paso a paso en NQ y en oro.**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**7. ¿Por qué un NFP débil a veces SUBE al Nasdaq y otras veces lo TUMBA?**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**8. Escribe tu propia regla personal pa' ventanas de noticias (cuántos minutos antes/después, qué eventos, qué haces con una posición abierta):**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**9. Marca en tu calendario de esta semana: ¿qué datos de alto impacto en USD salen y a qué hora ET?**

________________________________________________________________________

________________________________________________________________________

**10. La frase de este volumen que más te pegó, y por qué:**

________________________________________________________________________

________________________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

Responde sin mirar las lecciones. 10 preguntas.

**1. (Selección múltiple)** El precio sube, en mecánica real, porque:
- A) Hay más compradores que vendedores en el mercado.
- B) Los compradores agresivos aceptan pagar precios cada vez más altos y consumen la oferta disponible.
- C) El indicador lo predijo.
- D) Los vendedores desaparecen del mercado.

**2. (Selección múltiple)** ¿Cuál orden MUEVE el precio?
- A) La orden limitada (pasiva) que espera en el libro.
- B) La orden a mercado (agresiva).
- C) El stop que todavía no se ha activado.
- D) Ninguna; el precio se mueve solo.

**3. (Respuesta corta)** Define liquidez en el sentido clásico, en una frase.

________________________________________________________________________

**4. (Selección múltiple)** En lenguaje SMC, la *buy-side liquidity* se acumula típicamente:
- A) Debajo de los mínimos viejos.
- B) En el medio del rango, sin nivel visible.
- C) Encima de los máximos previos (stops de cortos y buy stops de ruptura).
- D) Solo durante la sesión de Asia.

**5. (Respuesta corta)** El volumen alto en una vela, ¿qué te confirma y qué NO te confirma?

________________________________________________________________________

________________________________________________________________________

**6. (Selección múltiple)** La cadena macro correcta es:
- A) Dólar → dato → Fed → yields → Nasdaq.
- B) Dato → expectativas de la Fed → yields → dólar → Nasdaq y oro.
- C) Nasdaq → Fed → CPI → dólar.
- D) Oro → yields → NFP → Fed.

**7. (Selección múltiple)** El Core CPI se diferencia del Headline CPI porque excluye:
- A) Vivienda y servicios.
- B) Carros y tecnología.
- C) Comida y energía.
- D) Solo la gasolina.

**8. (Respuesta corta)** ¿Quién publica el CPI y el NFP, y a qué hora ET salen habitualmente ambos?

________________________________________________________________________

**9. (Selección múltiple)** Un NFP sale MUCHO más fuerte de lo esperado, con salarios calientes. La reacción típica inicial es:
- A) Yields y dólar bajan; Nasdaq y oro suben.
- B) El mercado piensa que la Fed no recortará pronto; yields y dólar suben; Nasdaq y oro bajo presión.
- C) Nada se mueve porque el empleo no le importa a la Fed.
- D) El oro sube siempre, sin excepción.

**10. (Respuesta corta)** ¿Por qué es peligroso estar operando justo en el minuto en que sale un dato de alto impacto? Menciona al menos dos razones mecánicas.

________________________________________________________________________

________________________________________________________________________

---
---

## ⚠️ CLAVE DE RESPUESTAS — no mires hasta terminar

---
---

**1. B** — En cada operación hay comprador y vendedor. Lo que sube el precio es la agresión compradora: aceptar pagar más y consumir la oferta nivel por nivel (Lección 1 y 2).

**2. B** — La orden a mercado (agresiva) cruza el spread y consume liquidez. La pasiva espera y forma la "pared" del bid/ask; no empuja (Lección 2).

**3.** Respuesta modelo: *"Liquidez es la facilidad de comprar o vender una cantidad sin mover mucho el precio: mercado con muchas órdenes, spread estrecho y ejecución rápida."* Vale cualquier redacción con esas tres ideas: facilidad, sin mover el precio, participación/órdenes disponibles (Lección 3).

**4. C** — Encima de máximos previos se apilan los stops de los cortos y los buy stops de ruptura: eso es buy-side liquidity. Debajo de mínimos sería sell-side liquidity (Lección 4).

**5.** Confirma **participación real**: mucha gente negoció en ese período/nivel. NO confirma la dirección futura ni que el movimiento vaya a continuar; el volumen más alto puede aparecer también en un agotamiento o una barrida que se devuelve (Lección 5).

**6. B** — Dato → expectativas de la Fed → rendimientos de bonos (yields) → dólar → Nasdaq y oro. El mercado reacciona a cómo cambia lo que espera de la Fed (Lección 7).

**7. C** — El Core CPI excluye comida y energía por ser componentes muy volátiles; así se ve mejor la inflación de fondo (vivienda, servicios, salud) (Lección 8).

**8.** Ambos los publica el **BLS (Bureau of Labor Statistics)**. Hora habitual de ambos: **8:30 a.m. ET**. El CPI es mensual (a mitad de mes aprox.) y el NFP usualmente el primer viernes del mes (Lecciones 8, 9 y 10).

**9. B** — Empleo fuerte + salarios calientes refuerza la idea de "Fed sin prisa pa' recortar": yields y dólar arriba, y presión típica inicial sobre Nasdaq y oro. Es la reacción típica, no una garantía (Lección 9).

**10.** Cualquiera dos de estas: el **spread se abre** (operar cuesta más); hay **deslizamiento/slippage** (ejecución lejos del precio visto); el **stop puede saltar con hueco** y ejecutarse peor; el precio puede **barrer pa' ambos lados en segundos** antes de elegir dirección, activando stops de los dos bandos (Lección 10).

---

### Fuentes consultadas pa' este volumen

- Binance Academy — *¿Qué es la liquidez y por qué importa?* — https://academy.binance.com/es/articles/liquidity-explained/
- Trader Profesional — *Liquidez en trading: qué es y cómo leerla en el order flow* — https://traderprofesional.com/liquidez-en-trading/
- Trading Wyckoff — *Oferta y Demanda en Trading: Cómo se Mueve el Precio* — https://tradingwyckoff.com/oferta-y-demanda/
- TraderSuite / BLS / Federal Reserve — *CPI, NFP and GDP explained, with central bank rate decisions* — https://tradersuite.io/articles/fundamentals/cpi-payrolls-gdp-rate-decisions/
- Effortless Charts — *The Macroeconomic Calendar Playbook: How FOMC, CPI & NFP Drive Markets* — https://effortlesscharts.com/macro-calendar-playbook

> Definiciones de CPI y NFP contrastadas entre la explicación basada en BLS/Fed de TraderSuite y la guía de indicadores de 1Trader (horarios 8:30 a.m. ET, FOMC 2:00 p.m. ET, 8 reuniones al año, meta PCE 2%): ambas coinciden con las fuentes oficiales citadas (BLS y Reserva Federal).

---

*Fin del Volumen 3 — Grado 3. Sigue el Volumen 4: Estructura de mercado.*

════════════════════════════════════════
