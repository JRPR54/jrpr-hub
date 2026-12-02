# VOLUMEN 2 — EL GRÁFICO DE VERDAD
## Grado 2 · Velas, timeframes y sesiones

> **Antes de empezar:** Este volumen asume que ya pasaste el Volumen 1.
> Ya sabes qué es el mercado, qué es NQ/MNQ/GC y cuánto vale un punto.
> Ahora vamos a aprender a **leer** lo que pasa en la pantalla.
> Esto es educación. Nada aquí es una señal ni una promesa.

---

## LECCIÓN 1 — El gráfico no es el mercado. Es el mapa.

En cristiano:

El mercado es la pelea real entre compradores y vendedores.
**El gráfico es el dibujo que esa pelea deja.**

Como el marcador de un juego: el marcador no es el juego, pero te dice quién va ganando, por cuánto, y cómo cambió el juego minuto a minuto.

Todo gráfico tiene dos ejes:

- **Eje vertical (derecha): el precio.** Arriba = más caro. Abajo = más barato.
- **Eje horizontal (abajo): el tiempo.** Izquierda = pasado. Derecha = presente. El tiempo siempre camina hacia la derecha.

Y hay varias formas de dibujar el precio:

- **Línea:** solo une los cierres. Simple, limpia, pero esconde lo que pasó en el medio.
- **Barras (OHLC):** muestran apertura, máximo, mínimo y cierre con una barrita.
- **Velas japonesas:** la misma información que las barras, pero en una forma visual mucho más clara. Es la que usa casi todo el mundo, y es la que vamos a dominar en este volumen.

> **Idea que te tienes que llevar:** No operas "velitas de colores". Operas lo que esas velas **representan**: cuatro precios reales en un periodo de tiempo.

---

## LECCIÓN 2 — Una vela = cuatro precios (OHLC)

Cada vela japonesa resume **un periodo de tiempo** en **cuatro datos**. En inglés los verás como **OHLC**:

| Letra | Inglés | En cristiano | Qué es |
|---|---|---|---|
| **O** | Open | Apertura | El primer precio del periodo |
| **H** | High | Máximo | El precio más alto del periodo |
| **L** | Low | Mínimo | El precio más bajo del periodo |
| **C** | Close | Cierre | El último precio del periodo |

Definición verificada (BabyPips y FTMO Academy coinciden): una vela muestra apertura, máximo, mínimo y cierre de un periodo; el cuerpo va entre apertura y cierre, y las mechas/sombras marcan el máximo y el mínimo.

### Ejemplo numérico — vela de 5 minutos del MNQ

Imagina una vela de 5 minutos con estos datos:

- Apertura (O): 25,000
- Máximo (H): 25,020
- Mínimo (L): 24,995
- Cierre (C): 25,015

¿Qué pasó en esos 5 minutos, contado como historia?

1. Empezó en 25,000.
2. En algún momento llegó a subir hasta 25,020.
3. En algún momento bajó hasta 24,995.
4. Cuando se acabaron los 5 minutos, quedó en 25,015.

Eso es todo. Una vela es una **historia comprimida**. No te dice el orden exacto de cada brinco dentro del periodo — pa' eso bajas a un timeframe menor — pero te da el principio, el final y los extremos.

### Ejemplo con el oro — vela de 1 hora del GC

- Apertura: $4,050.0
- Máximo: $4,062.0
- Mínimo: $4,047.0
- Cierre: $4,058.0

En esa hora, el oro abrió en 4,050, tocó 4,062 arriba, 4,047 abajo, y cerró en 4,058. Cerró por encima de donde abrió: hora positiva, aunque en el medio bajó un poco por debajo de la apertura.

---

## LECCIÓN 3 — Anatomía de la vela: cuerpo y mechas

Una vela tiene dos partes. Apréndetelas como si fueran tu nombre.

### 1. El cuerpo (body)

- Es el rectángulo grueso.
- Va **de la apertura al cierre**. Nada más.
- **Cuerpo grande:** el precio viajó mucho entre apertura y cierre. Un lado ganó claro ese periodo.
- **Cuerpo pequeño:** apertura y cierre quedaron cerca. Nadie ganó claro. Hubo empate o indecisión.

### 2. Las mechas (wicks) — también les dicen sombras o tails

- Son las líneas finitas que salen del cuerpo, arriba y abajo.
- **Mecha superior:** llega hasta el **máximo**. Su punta de arriba es el precio más alto del periodo.
- **Mecha inferior:** llega hasta el **mínimo**. Su punta de abajo es el precio más bajo del periodo.
- Mecha = sombra = tail. Tres nombres, la misma línea.

### El color

- **Vela alcista (verde, o blanca en gráficos clásicos):** el cierre quedó **por encima** de la apertura. En esa vela, el cuerpo tiene la apertura abajo y el cierre arriba.
- **Vela bajista (roja, o negra en clásicos):** el cierre quedó **por debajo** de la apertura. Apertura arriba, cierre abajo.

Ojo: el color lo puedes cambiar en tu plataforma. Verde/rojo es lo común, no una ley. Lo que manda no es el color bonito: es **dónde cerró vs. dónde abrió**.

### Dibújalo con palabras

Vela verde:
```
        |   ← punta de la mecha superior = MÁXIMO
        |
      ┌───┐ ← tope del cuerpo = CIERRE
      │   │
      │   │   cuerpo
      │   │
      └───┘ ← fondo del cuerpo = APERTURA
        |
        |   ← punta de la mecha inferior = MÍNIMO
```

Vela roja: igual, pero el tope del cuerpo es la APERTURA y el fondo es el CIERRE, porque cerró más abajo de donde abrió.

> **Truco de memoria:** En una vela, el cuerpo te dice **quién ganó el periodo** y por cuánto. Las mechas te dicen **hasta dónde llegó la pelea** antes de que se acabara el tiempo.

---

## LECCIÓN 4 — Leer mechas: lo que el precio intentó y no logró

Las mechas cuentan rechazo. Léelas así:

### Mecha superior larga

El precio subió bastante… pero **no se quedó arriba**. Cerró mucho más abajo de su máximo.

En cristiano: "Llegó hasta allá arriba y lo empujaron pa' abajo antes de cerrar."

Ejemplo MNQ, vela de 15 minutos:
- Máximo: 25,060 — Cierre: 25,015 — Apertura: 25,010
- La mecha de arriba es enorme comparada con el cuerpo chiquito.
- Lectura honesta: hubo un intento fuerte hacia arriba que no se sostuvo en ese periodo. No es automáticamente "vende". Es información: arriba hubo rechazo **en esa vela**.

### Mecha inferior larga

El precio bajó bastante… pero **no se quedó abajo**. Cerró mucho más arriba de su mínimo.

En cristiano: "Cayó hasta allá abajo y lo rescataron antes de cerrar."

### Cuerpo completo, casi sin mechas

Apertura en un extremo, cierre en el otro, sin mucho retroceso. Un lado controló el periodo de principio a fin. En los libros clásicos a una vela así, sin mechas, le dicen **marubozu**. No necesitas el nombre japonés pa' entenderla: es dominio claro en ese periodo.

### Cuerpo casi en cero: el doji

Si apertura y cierre quedan prácticamente en el mismo precio, el cuerpo se vuelve una rayita. La vela se ve como una cruz o un signo de más. Se llama **doji**.

Significa, en simple: **ese periodo terminó en empate**, aunque en el medio haya habido pelea (mechas). Empate no es dirección. Es pausa / indecisión en ese timeframe — nada más, nada menos.

> **Advertencia honesta:** Una sola vela no predice el futuro.
> Una mecha larga no garantiza reversa. Un doji no garantiza cambio de tendencia.
> Las velas describen lo que **ya pasó** en su periodo. La lectura mejora con contexto: dónde está el precio, qué hora es, qué timeframe estás mirando. Eso viene ahora.

---

## LECCIÓN 5 — ¿Qué NO te dice una vela?

Pa' que no te vendan humo en redes:

Una vela **no** te dice:

1. **El orden de los movimientos dentro del periodo.** Una vela de 1 hora con máximo arriba y mínimo abajo no te dice si primero subió y después bajó, o al revés. Pa' eso miras un timeframe menor.
2. **El volumen exacto de cada segundo.** El volumen suele venir como dato aparte (otra columna/histograma), no dentro de la forma de la vela.
3. **Por qué se movió.** La vela registra el resultado. La causa — una noticia, un dato, un banco central — está fuera del gráfico.
4. **Qué va a pasar después.** Ninguna forma de vela es una garantía. Quien te diga "esta vela siempre significa X" te está vendiendo certeza falsa.

Si grabas esto, ya estás por encima de la mitad de los videos de TikTok sobre velas.

---

## LECCIÓN 6 — Timeframes: el mismo mercado, con distinto zoom

**Timeframe = cuánto tiempo dura cada vela.**

- En **1m**, cada vela = 1 minuto.
- En **5m**, cada vela = 5 minutos.
- En **1H**, cada vela = 1 hora.
- En **Diario (1D)**, cada vela = un día de trading.

El mercado es el mismo. Lo que cambia es el **zoom**.

Analogía simple: es como mirar un mapa.
- Zoom lejos (diario/semanal): ves el país completo, las rutas grandes.
- Zoom cerca (1m): ves tu calle. Útil pa' caminar, inútil pa' planear el viaje.

### Cómo se construye una vela grande con velas chiquitas

Esto es clave y mucha gente nunca lo entiende:

Una vela de 1 hora está hecha de doce velas de 5 minutos (o sesenta de 1 minuto).
- La **apertura** de la vela de 1H = apertura de la primera vela chiquita.
- El **cierre** de la de 1H = cierre de la última vela chiquita.
- El **máximo** de la de 1H = el máximo más alto de todas las chiquitas.
- El **mínimo** de la de 1H = el mínimo más bajo de todas.

Por eso una vela diaria puede verse tranquila por fuera y, por dentro, haber tenido una guerra. El timeframe mayor **resume**; el menor **detalla**.

---

## LECCIÓN 7 — ¿Pa' qué sirve cada timeframe?

No hay timeframe "mejor". Hay timeframe **correcto pa' cada pregunta**.

| Timeframe | Pregunta que responde | Uso típico |
|---|---|---|
| **Semanal / Diario (1W / 1D)** | ¿Cuál es la dirección grande? ¿Dónde están los niveles importantes? | Contexto. El mapa del viaje. |
| **4H / 1H** | ¿Cómo se está desarrollando el día/semana? ¿Dónde está la estructura? | Planificación. Zonas, tendencia intermedia. |
| **15m** | ¿Cómo viene la sesión? ¿Dónde se armó el rango? | Puente entre contexto y ejecución. |
| **5m** | ¿Dónde está mi entrada/salida con precisión razonable? | Ejecución típica de day trading. |
| **1m** | ¿Qué está pasando ahora mismo, al detalle? | Ajuste fino. También: la mayor fuente de ruido y de sobreoperar. |

### El error clásico del timeframe

Mirar **solo** el 1m es como manejar mirando únicamente el bonete del carro.

- En 1m, todo parece enorme. Un movimiento de 8 puntos en MNQ se ve como un crash.
- En el diario, esos mismos 8 puntos pueden ser una mecha insignificante.

Y al revés también es error: mirar solo el diario cuando tu stop vive en el 5m te deja ciego al detalle que te saca.

### Método simple de 3 pantallas (educativo, no un sistema)

1. **Arriba (Diario/4H):** dirección y niveles grandes. ¿Estoy a favor o en contra del viento?
2. **Medio (1H/15m):** estructura de la sesión. ¿Dónde está el rango, dónde se rompió?
3. **Abajo (5m/1m):** ejecución. ¿Dónde entro, dónde me salgo si estoy mal, convertido a dólares (Volumen 1, Lección 9)?

Primero contexto, después detalle. Nunca al revés.

> **Frase pa' la pared:** El timeframe alto manda el contexto. El timeframe bajo ejecuta. Confundir sus trabajos cuesta dinero.

---

## LECCIÓN 8 — El día tiene sesiones: el mercado respira por turnos

Los futuros de CME están abiertos casi todo el día (Volumen 1), pero **no todo el día es igual**. El mundo opera por turnos, según qué centros financieros estén despiertos.

Las tres sesiones grandes que todo trader de NQ y oro debe conocer:

| Sesión | Hora aprox. en ET* | Hora UTC aprox. | Personalidad |
|---|---|---|---|
| **Asia (Tokio)** | ~7:00–8:00 p.m. – 4:00 a.m. ET | 00:00 – 09:00 UTC | Lenta, rangos |
| **Londres (Europa)** | ~3:00 a.m. – 12:00 p.m. ET | 08:00 – 17:00 UTC | Despierta el mercado, volumen fuerte |
| **Nueva York** | ~8:00 a.m. – 5:00 p.m. ET | 13:00 – 22:00 UTC | La tuya: acciones de EE. UU., noticias, máximo volumen junto a Londres |

\* Las horas exactas se mueven 1 hora con los cambios de horario de verano (DST), y EE. UU. y Europa cambian en fechas distintas. Por eso verás tablas con 1 hora de diferencia según la época del año. Verifica siempre contra tu reloj en ET, que es tu zona.

Fuentes contrastadas (MQL5, FTMO Academy, SAPP Academy) coinciden en la estructura UTC: Tokio 00:00–09:00, Londres 08:00–17:00, Nueva York 13:00–22:00 UTC, con Sydney como apertura previa de menor liquidez.

### Un detalle que evita confusión

En futuros, la sesión de CME **abre el domingo a las 6:00 p.m. ET** y ese bloque de la noche ya pertenece al siguiente día de trading. Por eso a veces verás que "el lunes" empezó el domingo en la noche en tu plataforma. No es un error: es la convención de CME Globex.

---

## LECCIÓN 9 — Asia: la sesión lenta que arma el rango

**Horario núcleo:** la noche en tu reloj de Florida — aproximadamente desde las 7:00–8:00 p.m. hasta las 4:00 a.m. ET (Tokio 00:00–09:00 UTC). Incluye la apertura previa de Sydney, la de menor liquidez.

**Personalidad, en cristiano:**

- Menos participantes en índices de EE. UU. La bolsa de acciones está cerrada.
- Movimientos más lentos, más laterales. El precio suele construir un **rango**: máximo y mínimo relativamente claros.
- Spreads a veces más anchos, y un titular suelto puede dar un brinco exagerado porque hay poca gente pa' absorberlo.
- Lo que sí se mueve con más sentido en Asia: yen (JPY), dólar australiano y neozelandés, y noticias de Japón/China/Australia.

**Pa' ti, en NQ y oro:**
- El rango de Asia es información valiosa: muchas veces Londres y Nueva York reaccionan contra ese máximo/mínimo asiático — lo rompen, lo respetan o lo barren y regresan. Anótalo aunque no operes de noche.
- El oro sí puede moverse en Asia si hay noticia geopolítica o movimiento fuerte del dólar, pero su sesión "de verdad" en volumen llega con Londres y Nueva York.

> **Lectura honesta:** Asia no es "mala". Es **distinta**. Esperar de Asia el mismo movimiento que de Nueva York es como esperar tráfico de hora pico a las 3:00 a.m.

---

## LECCIÓN 10 — Londres: cuando el mercado despierta de verdad

**Horario núcleo:** aproximadamente **3:00 a.m. – 12:00 p.m. ET** (08:00–17:00 UTC).

**Personalidad:**

- Londres es uno de los centros financieros más grandes del mundo. Cuando abre, el volumen global da un salto.
- El rango tranquilo de Asia frecuentemente se pone a prueba: Londres lo rompe, lo extiende o lo rechaza.
- En forex, es la sesión dominante pa' EUR y GBP. En índices y oro, marca el arranque serio del día europeo.
- La primera hora de Londres suele traer el primer movimiento con intención del día.

**Pa' ti:**
- Si operas temprano en la mañana de Florida, estás viendo la segunda mitad de Londres — todavía con buen volumen.
- El oro (GC) se activa fuerte con Londres: Europa tiene mercado físico y financiero de oro muy importante.
- Ojo con datos económicos europeos en la madrugada ET: pueden mover el dólar, y por rebote, el oro y hasta el sentimiento del Nasdaq antes de que abra EE. UU.

---

## LECCIÓN 11 — Nueva York: tu sesión principal

**Horario núcleo:** aproximadamente **8:00 a.m. – 5:00 p.m. ET** (13:00–22:00 UTC), con el corazón en la sesión regular de acciones: **9:30 a.m. – 4:00 p.m. ET**.

**Personalidad:**

- Es la sesión del Nasdaq de verdad: a las 9:30 a.m. abre la bolsa, entran las acciones, los ETFs, las opciones y todo el ecosistema a la vez.
- Aquí salen los **datos duros de EE. UU.**: empleo (NFP), inflación (CPI), decisiones de la Fed (FOMC), ventas al detal, etc. Muchos se publican a las **8:30 a.m. ET**, una hora antes de la apertura — y el NQ y el oro pueden explotar en segundos con el dato.
- La apertura de las 9:30 suele traer el volumen más alto y los movimientos más rápidos del día.
- Al mediodía ET (aprox. 12:00–2:00 p.m.) el ritmo a menudo baja: almuerzo en EE. UU., Londres ya cerró. No siempre, pero es un patrón frecuente: menos volumen, más chop.
- El cierre (3:30–4:00 p.m.) vuelve a subir el volumen: fondos ajustan posiciones y sale el flujo de cierre.

### El solape Londres–Nueva York: la hora pico del planeta

De aproximadamente **8:00 a.m. a 12:00 p.m. ET**, Londres y Nueva York están abiertos **a la vez**.

- Es la ventana de **mayor liquidez y, a menudo, mayor volatilidad** del día global.
- Spreads más estrechos por la competencia de participantes.
- Los movimientos tienden a ser más "de verdad": hay suficiente gente pa' sostenerlos… o pa' revertirlos con fuerza.

> **Traducción pa' tu vida en Florida:** Tu mañana, de 8:00 a.m. a 12:00 p.m. ET, es la hora pico mundial. La apertura de las 9:30 vive dentro de esa ventana. Por eso esa franja concentra tanto movimiento en NQ y en oro — y también tantos errores por velocidad.

---

## LECCIÓN 12 — ¿Por qué importa la hora? (La lección que une todo)

Junta las piezas del volumen:

1. **La misma vela no significa lo mismo a toda hora.**
   Una vela de 5 minutos con cuerpo grande a las 9:35 a.m. (apertura, volumen masivo) no pesa igual que la misma forma a las 2:00 a.m. (Asia, poca gente). La forma es igual. El contexto no.

2. **Las noticias tienen hora fija.**
   CPI y empleo a las 8:30 a.m. ET. FOMC típicamente a las 2:00 p.m. ET con conferencia después. Si no sabes qué sale hoy y a qué hora, el gráfico te va a "sorprender" con un brinco que estaba en el calendario desde hace semanas.

3. **El timeframe y la sesión se combinan.**
   El rango de Asia se lee mejor en 15m/1H. La apertura de Nueva York se ejecuta, si acaso, en 5m con el contexto del 1H/diario. Cada sesión pide su zoom.

4. **Tu cuerpo también tiene horario.**
   Operar la apertura de Nueva York durmiendo 3 horas no es disciplina, es sabotaje. La sesión correcta también es la que calza con tu vida y tu descanso — tema serio pa' alguien que ha trabajado turnos largos.

### Tabla resumen pa' tu pared (ET, aprox.)

| Hora ET | Qué está pasando | Qué esperar típicamente |
|---|---|---|
| 6:00 p.m. (dom.–jue.) | Reabre CME Globex | Arranque de la sesión de trading siguiente |
| Noche – 4:00 a.m. | Asia | Lento, rango, cuidado con brincos por poca liquidez |
| 3:00 a.m. – 12:00 p.m. | Londres | Volumen sube, se prueba el rango de Asia |
| 8:30 a.m. | Datos grandes de EE. UU. (muchos días) | Volatilidad repentina en NQ y GC |
| 8:00 a.m. – 12:00 p.m. | **Solape Londres + Nueva York** | Máxima liquidez del día |
| 9:30 a.m. – 4:00 p.m. | Bolsa de EE. UU. abierta | Sesión principal del Nasdaq |
| 12:00 – 2:00 p.m. | Mediodía NY | A menudo más lento / chop |
| 2:00 p.m. (días FOMC) | Decisión de la Fed | Volatilidad alta |
| 4:00 p.m. | Cierra la bolsa | Volumen de cierre, luego baja el ritmo |
| 5:00 – 6:00 p.m. | Pausa diaria CME | Mercado de futuros en mantenimiento |

> **Idea final del volumen:** El gráfico sin reloj es la mitad de la historia.
> Vela + timeframe + sesión + calendario. Esas cuatro, juntas, son "el gráfico de verdad".

---

## RESUMEN DEL VOLUMEN 2 — EN 10 LÍNEAS

1. El gráfico es el mapa; el mercado es la pelea real. Precio = eje vertical, tiempo = eje horizontal.
2. Cada vela = 4 precios: **apertura, máximo, mínimo, cierre (OHLC)** en su periodo.
3. El **cuerpo** va de apertura a cierre. Las **mechas** llegan al máximo y al mínimo.
4. Verde = cerró sobre la apertura. Rojo = cerró bajo la apertura.
5. Mecha larga = el precio llegó hasta ahí y no se quedó. Doji = cierre ≈ apertura: empate.
6. Una vela no dice el orden interno, ni la causa, ni el futuro.
7. **Timeframe = duración de cada vela.** Alto = contexto. Bajo = ejecución. Una vela de 1H resume doce de 5m.
8. Sesiones: **Asia** lenta y de rango, **Londres** despierta el volumen, **Nueva York** es la principal pa' NQ y GC.
9. El **solape Londres–NY (~8:00 a.m.–12:00 p.m. ET)** es la hora pico mundial.
10. Las noticias tienen hora (8:30 a.m. datos, 2:00 p.m. FOMC). La hora cambia el significado de la misma vela.

---

## ✍️ TU ESPACIO DE ESTUDIO

**1. Dibuja (con números) una vela del MNQ y rotula apertura, máximo, mínimo y cierre. Invéntate los 4 precios y escribe qué pasó en ese periodo:**

O: ________   H: ________   L: ________   C: ________

Historia de esa vela, en tus palabras:

______________________________________________________________________

______________________________________________________________________

**2. Ves una vela de 15m en el oro con una mecha inferior bien larga y cierre cerca del máximo. ¿Qué pasó ahí, en cristiano? ¿Y qué NO puedes concluir de esa sola vela?**

______________________________________________________________________

______________________________________________________________________

______________________________________________________________________

**3. Explica con tus palabras la diferencia entre mirar el gráfico en 1m vs. en diario. ¿Qué se gana y qué se pierde en cada uno?**

______________________________________________________________________

______________________________________________________________________

**4. Arma tu plan de 3 pantallas: ¿qué timeframe usarías pa' contexto, cuál pa' estructura y cuál pa' ejecutar? ¿Por qué?**

Contexto: ____________  Estructura: ____________  Ejecución: ____________

______________________________________________________________________

**5. Describe las tres sesiones con una palabra tuya cada una y su hora ET aproximada:**

Asia: ____________________  Londres: ____________________  Nueva York: ____________________

**6. ¿Por qué una vela grande a las 9:35 a.m. no pesa lo mismo que la misma vela a las 2:00 a.m.?**

______________________________________________________________________

______________________________________________________________________

**7. Escribe los datos/horas que debes revisar ANTES de operar un día normal (tu checklist de reloj):**

______________________________________________________________________

______________________________________________________________________

**8. ¿Qué sesión calza mejor con tu horario de vida hoy, y cuál debes evitar por descanso? Sé honesto:**

______________________________________________________________________

______________________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

Responde sin mirar atrás. Después verifica con la clave al final.

**1. (Selección múltiple)** Las siglas OHLC representan:
- A) Open, High, Low, Close — apertura, máximo, mínimo, cierre
- B) Order, Hold, Limit, Cancel
- C) Open, High, Limit, Cost
- D) Only High Low Candles

**2. (Selección múltiple)** En una vela alcista (verde):
- A) El cierre quedó por debajo de la apertura
- B) El cierre quedó por encima de la apertura
- C) No hubo mechas
- D) El máximo es igual al mínimo

**3. (Respuesta corta)** ¿Qué marca la punta de la mecha superior y qué marca la punta de la mecha inferior?

______________________________________________________________________

**4. (Selección múltiple)** Una vela con apertura y cierre prácticamente iguales, con cuerpo casi en cero, se conoce como:
- A) Marubozu
- B) Doji
- C) Una vela de volumen
- D) Un gap

**5. (Selección múltiple)** Una vela de 1 hora está compuesta por:
- A) 4 velas de 15m, y su apertura es la de la primera y su cierre el de la última
- B) Solo 1 vela de 1 minuto repetida
- C) 24 velas diarias
- D) Ninguna vela menor; se forma sola

**6. (Respuesta corta)** Nombra la función principal del timeframe alto y la del timeframe bajo en el método de 3 pantallas.

______________________________________________________________________

______________________________________________________________________

**7. (Selección múltiple)** La sesión que típicamente es más lenta y tiende a formar rangos en los índices de EE. UU. es:
- A) Nueva York
- B) El solape Londres–Nueva York
- C) Asia
- D) La apertura de las 9:30 a.m.

**8. (Selección múltiple)** El solape Londres–Nueva York ocurre aproximadamente a:
- A) 2:00–4:00 a.m. ET
- B) 8:00 a.m.–12:00 p.m. ET
- C) 6:00–7:00 p.m. ET
- D) 12:00–2:00 a.m. ET

**9. (Respuesta corta)** ¿A qué hora ET se publican muchos de los datos grandes de EE. UU. (como inflación y empleo) y a qué hora suele ser la decisión del FOMC?

______________________________________________________________________

**10. (Selección múltiple)** Una mecha superior muy larga en una vela sugiere que:
- A) El precio nunca subió en ese periodo
- B) El precio subió hasta ese máximo, pero cerró mucho más abajo: hubo rechazo arriba en ese periodo
- C) Garantiza que el precio va a caer el resto del día
- D) Es un error de la plataforma

---
---

## ⚠️ CLAVE DE RESPUESTAS — NO MIRES HASTA TERMINAR

---
---

**1. A.** OHLC = Open (apertura), High (máximo), Low (mínimo), Close (cierre). Son los cuatro precios que toda vela resume.

**2. B.** Vela verde/alcista = cierre por encima de la apertura. El cuerpo tiene la apertura abajo y el cierre arriba.

**3.** La punta de la mecha superior marca el **máximo** (el precio más alto del periodo). La punta de la mecha inferior marca el **mínimo** (el precio más bajo del periodo).

**4. B.** Doji: apertura ≈ cierre, cuerpo casi cero. Indica empate/indecisión en ese periodo, no una dirección garantizada.

**5. A.** Una vela de 1H resume cuatro velas de 15m (o doce de 5m, o sesenta de 1m): apertura de la primera, cierre de la última, máximo más alto y mínimo más bajo de todas.

**6.** Timeframe alto (diario/4H): da el **contexto** — dirección grande y niveles importantes. Timeframe bajo (5m/1m): sirve pa' **ejecutar** — precisar entrada y salida. El de en medio (1H/15m) conecta ambos con la estructura de la sesión.

**7. C.** Asia (Tokio) tiene menos participantes en índices de EE. UU., movimientos más lentos y tendencia a rangos. Eso no la hace inútil: su rango es referencia pa' Londres y Nueva York.

**8. B.** Aproximadamente 8:00 a.m.–12:00 p.m. ET, cuando Londres (08:00–17:00 UTC) y Nueva York (13:00–22:00 UTC) coinciden. Es la ventana de mayor liquidez global.

**9.** Muchos datos grandes salen a las **8:30 a.m. ET**. La decisión del FOMC suele anunciarse a las **2:00 p.m. ET**, seguida de conferencia de prensa. Verifica siempre el calendario económico del día: no todos los días hay dato a las 8:30.

**10. B.** La mecha superior larga muestra que el precio alcanzó ese máximo pero no se sostuvo: cerró mucho más abajo. Describe rechazo en ese periodo. La opción C es incorrecta a propósito: ninguna vela **garantiza** lo que pasará después.

---

## FUENTES — VOLUMEN 2

Definiciones verificadas y contrastadas en internet (noviembre 2026):

- **BabyPips** — "What is a Japanese Candlestick?" y "Japanese Candlestick Anatomy: Body and Shadows": OHLC, cuerpo entre apertura y cierre, sombras/mechas hasta el máximo y el mínimo, vela alcista vs. bajista, doji. https://www.babypips.com/learn/forex/what-is-a-japanese-candlestick y https://www.babypips.com/learn/forex/sexy-bodies-and-strange-shadows
- **FTMO Academy** — "Japanese Candlesticks: OHLC, Body and Wicks": anatomía de la vela, marubozu (sin mechas) y vela sin cuerpo. https://academy.ftmo.com/en/courses/technical-analysis-of-financial-markets/charts-and-timeframes/japanese-candlesticks
- **FTMO Academy** — "Forex Trading Hours: Sessions and Overlaps": sesiones Sídney/Tokio/Londres/Nueva York, domingo 22:00 UTC a viernes 22:00 UTC, comportamiento por sesión y solapes. https://academy.ftmo.com/en/courses/technical-analysis-of-financial-markets/charts-and-timeframes/forex-trading-hours-and-sessions
- **MQL5** — "Forex Trading Sessions Explained: London, New York, Tokyo & Sydney": tabla UTC — Sídney 22:00–07:00, Tokio 00:00–09:00, Londres 08:00–17:00, Nueva York 13:00–22:00; características de liquidez por sesión. https://www.mql5.com/en/blogs/post/776109
- **SAPP Academy** — Sesiones en GMT/EST y características: Asia rango y baja volatilidad, Londres mayor volumen, Nueva York reacción a noticias de EE. UU., solape Londres–NY 13:00–17:00 GMT. https://sappacademy.com/en/forex-beginner-module3.html
- **CME Group / NinjaTrader / TradeStation** (horarios Globex citados en el Volumen 1) — Reapertura domingo 6:00 p.m. ET y pausa diaria 5:00–6:00 p.m. ET, base pa' ubicar las sesiones en futuros.
- **Nasdaq / TradeStation** (horarios de acciones citados en el Volumen 1) — Sesión regular de acciones 9:30 a.m.–4:00 p.m. ET, corazón de la sesión de Nueva York.

> Nota: las horas de sesión cambian 1 hora con el horario de verano (DST), y EE. UU. y Europa cambian en fechas distintas — por unas semanas al año el solape se estira o se encoge 1 hora. Tu referencia manda: reloj en ET y calendario económico del día.

*Fin del Volumen 2 — Grado 2. Siguiente: Volumen 3 (cuando se asigne).*

════════════════════════════════════════
