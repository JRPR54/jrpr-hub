# VOLUMEN 10 — El Plan Completo
## Grado 10 · Guía de Lenguaje del Trading

> **Aviso claro:** Esto es material educativo. Nada aquí es promesa de ganancias ni recomendación de trades. Operar futuros (NQ, MNQ, GC) conlleva riesgo de pérdida. Este volumen final une todo lo aprendido: estructura, liquidez, ICT, riesgo y psicología en UN solo modelo tuyo, con una forma honesta de probarlo.

---

## Dónde estás parado

En los volúmenes anteriores aprendiste las piezas por separado:

- **Estructura** — hacia dónde se mueve el mercado y en qué marco estás parado.
- **Liquidez** — dónde están los stops de los demás y hacia dónde el precio suele ir a buscarlos.
- **ICT** — los conceptos de tiempo, barridas, desplazamiento y zonas de entrada.
- **Riesgo y psicología (Vol. 9)** — cuánto arriesgas, cómo mides en R y cómo te proteges de ti mismo.

Una pieza suelta no es un sistema. Este volumen es el pegamento: cómo se convierte todo eso en UN modelo con reglas escritas, una rutina y una forma de evaluarlo sin engañarte.

---

## Lección 1 — Un modelo propio: una sola historia, no cinco estrategias

### ¿Qué es un "modelo"?

Un modelo es UNA secuencia de condiciones que se tienen que dar, en orden, pa' que exista un trade. No es "a veces uso esto, a veces lo otro, según me sienta". Es lo contrario del impulso: es lo mismo, siempre, de la misma manera.

### La secuencia (así se unen las piezas)

Piensa el modelo como una cadena de 5 eslabones. Si falta uno, no hay trade:

1. **Contexto (estructura):** ¿Cuál es la dirección del marco mayor (ej. 1H / 4H)? ¿Estoy buscando largos con la tendencia o contra ella? Operar a favor del contexto no garantiza nada, pero operar sin contexto es nadar sin saber pa' dónde va la corriente.
2. **Zona de interés (liquidez):** ¿Dónde está la liquidez que el precio probablemente busca? (Máximos/mínimos anteriores, equal highs/lows, stops obvios.) ¿El precio ya llegó a esa zona o todavía no?
3. **Confirmación (ICT):** ¿Hubo barrida de liquidez y desplazamiento en mi dirección? ¿Se formó la estructura menor a mi favor (cambio de estructura en marco corto)?
4. **Entrada definida:** Precio de entrada, stop en la invalidación y target con R:R mínimo aceptable (ej. al menos 1:1.5 o 1:2, según TU regla escrita en el Vol. 9).
5. **Riesgo calculado:** Contratos según la fórmula de position sizing, dentro de tu límite por trade y sin haber tocado tu límite diario.

**En cristiano:** Contexto dice pa' dónde. Liquidez dice dónde mirar. ICT dice cuándo. El plan de riesgo dice cuánto. Si una de las cuatro respuestas es "no sé", la respuesta del trade es "no".

### Un solo modelo, dominado, vale más que cinco a medias

- Un modelo te da datos comparables: 50 trades del MISMO modelo dicen algo; 50 trades de 5 inventos distintos no dicen nada.
- Cuando el modelo pierde (y va a perder en rachas), sabes qué estás evaluando. Cuando "el modelo" eres tú improvisando, no hay nada que evaluar.
- Puedes tener un segundo modelo en el futuro — pero se prueba y se aprueba por separado, como un modelo nuevo, no mezclado a mitad de semana.

### Ejemplo de modelo escrito en una tarjeta (plantilla)

> **Mi modelo (versión 1):** En sesión de Nueva York, busco la dirección del marco 1H. Espero barrida de un máximo/mínimo de liquidez claro en 5m/15m, con desplazamiento en contra de la barrida. Entro en el retroceso a la zona (FVG / order block, según lo definido en volúmenes anteriores). Stop: más allá del extremo barrido. Target: la próxima liquidez en la dirección del contexto, mínimo 1:1.5. Riesgo: 1% máximo. Máximo 3 trades al día. Si no se dan TODAS las condiciones, no opero.

Fíjate: cabe en una tarjeta. Si tu modelo no cabe en una tarjeta, todavía no es un modelo: es una lista de deseos.

---

## Lección 2 — El checklist pre-trade: el piloto no despega de memoria

Los pilotos con miles de horas de vuelo usan checklist igual. No es falta de conocimiento: es que bajo presión la memoria falla y la emoción empuja. Tu checklist hace el mismo trabajo.

### Checklist pre-trade paso a paso (ejemplo completo)

**ANTES de la sesión (una vez):**
- [ ] Revisé el calendario económico: ¿qué noticias salen hoy y a qué hora? (Evito entrar justo en datos de alto impacto, según mi regla.)
- [ ] Sé mi límite diario de pérdida y cuántos R me quedan hoy.
- [ ] Dormí y estoy en condición de operar. Si no, hoy es día de práctica o de no operar.
- [ ] Marqué en el gráfico: dirección del contexto, zonas de liquidez arriba y abajo.

**ANTES de cada trade (cada vez, sin excepción):**
- [ ] ¿El contexto (marco mayor) apoya esta dirección?
- [ ] ¿El precio está en mi zona de liquidez / interés?
- [ ] ¿Ocurrió mi confirmación (barrida + desplazamiento / cambio de estructura)?
- [ ] Mi entrada es: ______ Mi stop es: ______ Mi target es: ______
- [ ] El R:R es al menos mi mínimo (____:1). Si no da, no hay trade.
- [ ] Calculé los contratos con la fórmula: riesgo $______ ÷ riesgo por contrato $______ = ______ contratos (redondeado hacia abajo).
- [ ] El stop va colocado como orden en la plataforma al entrar, no "mental".
- [ ] No he tocado mi límite diario ni mi máximo de trades de hoy.
- [ ] Mi estado emocional está en calma (si hay FOMO, coraje o euforia: NO entro y lo anoto).

**Si un solo cuadro queda sin marcar, no hay trade.** No "casi checklist". O completo, o no es tu modelo.

### Por qué funciona

El checklist mueve la decisión del momento caliente al papel frío. En vivo ya no "decides si este trade vale": verificas si cumple. Verificar es fácil bajo presión; decidir, no.

---

## Lección 3 — Backtesting: practicar con el pasado sin hacerte trampa

### ¿Qué es backtesting?

Aplicar tus reglas — las mismas, escritas, sin cambiarlas a mitad de camino — a datos pasados, trade por trade, registrando qué habría pasado. Es el gimnasio del modelo: ahí se equivoca uno gratis.

### Cómo hacerlo paso a paso

1. **Congela las reglas ANTES de empezar.** Escríbelas (tu tarjeta de la Lección 1). Si cambias una regla a mitad de la prueba, la prueba se reinicia: los trades anteriores ya no cuentan pa' la versión nueva.
2. **Elige el periodo y avanza vela por vela.** En plataformas con replay (ej. el modo replay de TradingView u otras herramientas de práctica), avanza sin ver el futuro. Si ves el gráfico completo antes de "entrar", tu cerebro ya sabe el final y la prueba no vale.
3. **Registra cada trade igual que en el journal real:** fecha, entrada, stop, target, tamaño según tu fórmula, resultado en R, y si el setup cumplía TODAS las condiciones.
4. **Incluye los costos.** Comisiones (y un estimado de slippage) salen de cada resultado. Un modelo que gana sin costos y pierde con costos, pierde.
5. **No escojas solo los días bonitos.** Prueba en distintos tipos de mercado: días de tendencia, días de rango, días de noticias. Un modelo probado solo en un mercado alcista limpio no está probado.
6. **Después del backtest viene el forward test:** operar el modelo en práctica/demo (o tamaño mínimo) con precio en vivo, sin poder ver el futuro. El backtest dice "funcionó en el pasado"; el forward test dice "yo puedo ejecutarlo en el presente". Son dos preguntas distintas y necesitas las dos respuestas.

### Los errores que invalidan un backtest

- **Cambiar las reglas sobre la marcha** porque "esta vez era obvio". Eso ya no es prueba, es narración.
- **Overfitting (sobreajuste):** ajustar y ajustar parámetros hasta que el pasado se vea perfecto. Resultado: un modelo que memorizó el pasado y no entiende el presente. Defensa: reglas simples, pocos parámetros, y prueba en datos que NO usaste pa' ajustar.
- **Mirar el futuro:** entrar "porque después se ve que subió". En replay serio, la vela que no ha salido no existe.
- **Muestra chiquita:** 10 trades buenos no prueban nada (siguiente lección).

---

## Lección 4 — ¿Cómo sabes si un modelo "funciona"? Los números honestos

Aquí está la parte que separa al que se autoengaña del que aprende. Un modelo se evalúa con cuatro números, calculados sobre una muestra suficiente.

### Los cuatro números

1. **Tamaño de muestra (N):** ¿cuántos trades cerrados?
2. **Win rate:** % de trades ganadores.
3. **Expectancy (expectativa):** el resultado promedio por trade, en R.
   `Expectancy = (win rate × ganancia promedio en R) − (% de pérdidas × pérdida promedio en R)`
4. **Drawdown máximo:** la peor caída pico-a-valle de la muestra, en % o en R.

### Ejemplo calculado completo

Tu backtest de 100 trades arroja: win rate 40%, ganancia promedio +2.5R, pérdida promedio −1R.

- Expectancy = (0.40 × 2.5) − (0.60 × 1.0) = 1.0 − 0.6 = **+0.4R por trade**.
- En cristiano: en promedio, cada trade de este modelo rindió 0.4 veces lo arriesgado, EN ESA MUESTRA. Con riesgo de $100 por trade, serían ~$40 promedio por trade antes de costos.
- Compara con su win rate de empate: con ganancia/pérdida de 2.5 a 1, el breakeven es 1 ÷ 3.5 ≈ 28.6%. Tu 40% está por encima → la muestra sugiere ventaja. **Sugiere. No garantiza.**

El ejemplo contrario, pa' que veas la trampa: win rate de 70% suena espectacular, pero con ganancia promedio de +0.25R y pérdida promedio de −1R:
- Expectancy = (0.70 × 0.25) − (0.30 × 1.0) = 0.175 − 0.30 = **−0.125R por trade**.
- Gana 7 de cada 10… y pierde dinero. El win rate solo NO dice si un modelo funciona. Nunca.

### ¿Cuántos trades necesitas pa' creerte el número?

Esto es regla práctica respaldada por la estadística básica, no un número mágico:

- **Menos de ~30 trades:** no sostiene casi ninguna conclusión. Con 20 trades, que dos resultados cambien mueve el win rate de 60% a 50%. Eso es suerte midiendo, no un modelo.
- **~100 trades o más, en distintos tipos de mercado:** una base mucho más seria pa' estimar expectancy y drawdown.
- Piensa en margen de error: con 30 trades, un win rate medido de 55% es compatible con un win rate real de ~40% (perdedor) o de ~70%. Con 100+ trades ese rango se estrecha bastante.

**Regla honesta:** mientras más chiquita la muestra, más humilde la conclusión. "Va bien en 15 trades" se dice así: "15 trades no prueban nada todavía; sigo probando."

### Señales de autoengaño (bandera roja si te cachas en una)

- Contar solo los trades "del modelo" cuando ganan, y llamar "errores míos" a los mismos setups cuando pierden. En la muestra entra TODO lo que operaste bajo ese nombre.
- Cambiar el modelo después de cada semana mala y "reiniciar la cuenta" de la prueba.
- Evaluar por el mejor mes en vez del total.
- Ignorar el drawdown máximo porque "el total salió positivo". Un modelo con expectancy positiva pero drawdown de 60% no es operable por un humano real: lo abandonarías (o la firma te cerraría) antes de llegar a la parte buena.
- Creer que backtest positivo = ganancia futura segura. El pasado prueba que el modelo TUVO una ventaja en esas condiciones. El mercado cambia; por eso el forward test y la evaluación continua existen.

### Criterio práctico pa' decir "este modelo merece seguir"

- Muestra suficiente (idealmente 100+ trades entre backtest y forward).
- Expectancy positiva DESPUÉS de costos.
- Drawdown máximo que tu cuenta (y tu cabeza) pueden aguantar sin romper reglas.
- Tú puedes ejecutarlo: si en el forward test rompes las reglas la mitad de las veces, el problema ya no es el modelo.

---

## Lección 5 — La rutina diaria del trader

La rutina convierte la disciplina en horario. No dependes de "sentirte disciplinado": sigues el guion del día.

### ANTES de la sesión (30–45 min antes de operar)

1. **Revisa el calendario económico del día** y marca las horas de noticias fuertes. Decide de antemano tus ventanas de no operar alrededor de datos.
2. **Define el contexto:** tendencia del marco mayor en NQ y en oro, niveles clave, dónde está la liquidez arriba y abajo. Escríbelo en 2–3 líneas.
3. **Revisa TU estado:** ¿dormiste? ¿cómo estás de cabeza? Ponlo en el journal con un número (1–5). Día en 1–2 = tamaño mínimo o no operar en vivo.
4. **Recuerda tus números:** riesgo por trade, límite diario en R, máximo de trades. Escritos donde los veas.

### DURANTE la sesión

1. Solo operas tu checklist (Lección 2). Sin checklist completo, miras. Mirar también es trabajar.
2. Stop colocado al entrar. Sin excepciones.
3. Al cerrar cada trade: anótalo en el journal EN ESE MOMENTO (datos + emoción + ¿seguí el plan?).
4. Pausas programadas: tras 2 pérdidas seguidas, fuera de pantalla 15 minutos. Al tocar el límite diario, plataforma cerrada.
5. Nada de pantallas extra ni "un vistazo" a otros instrumentos fuera de tu plan.

### DESPUÉS de la sesión (15–20 min, el mismo día)

1. **Cierra el journal del día:** resultado total en R, trades tomados vs. trades del modelo, reglas rotas (si alguna).
2. **Califica tu ejecución, no tu P&L:** ¿Hoy fui A, B, C o F en proceso? Un día −1R con ejecución A es un buen día de trabajo. Un día +2R con ejecución F es una deuda que el mercado cobra después.
3. **Una sola lección del día,** escrita en una línea. No diez: una.
4. **Cierra todo y sal de las gráficas.** Revisar el mercado toda la noche no es dedicación: es la antesala del trade impulsivo de mañana.

---

## Lección 6 — La evaluación semanal: tu reunión contigo mismo

Una vez por semana (ej. fin de semana, sin mercado abierto), 30–45 minutos con tu journal. Esta reunión es donde el aprendizaje de verdad ocurre; la sesión solo produce los datos.

### La agenda de la reunión (en orden)

1. **Los números de la semana:** trades totales, win rate, expectancy en R, resultado neto en R, drawdown de la semana.
2. **Proceso vs. resultado:** ¿cuántos trades fueron 100% del modelo? ¿Cuántos fueron inventos? Calcula el resultado de cada grupo POR SEPARADO. Casi siempre, esa comparación enseña más que cualquier video.
3. **Las violaciones:** lista cada regla rota, cuánto costó en R, y qué la disparó (¿hora? ¿emoción? ¿noticia? ¿ir ganando?).
4. **El patrón de la semana:** UNA cosa que se repitió. Ej.: "mis tres pérdidas grandes fueron después de las 11:30am" o "moví el stop dos veces, ambas en el oro".
5. **UN ajuste pa' la próxima semana.** Uno solo, escrito. Ej.: "no opero después de las 11:30am" o "riesgo baja a 0.5% hasta completar 20 trades del modelo corridos". Cinco ajustes a la vez no se pueden medir; uno sí.
6. **¿El modelo sigue cumpliendo los criterios de la Lección 4?** Con la muestra creciendo (backtest + forward + real), revisa expectancy y drawdown máximo acumulado. Si la muestra ya es grande y la expectancy es negativa después de costos, la conclusión honesta es que ESE modelo, así definido, no tiene ventaja — y eso también es un resultado valioso: te ahorra meses de pagarlo en vivo.

### Lo que la evaluación semanal NO es

- No es una sesión de castigo. Es contabilidad honesta.
- No es el momento de rediseñar todo el modelo con el coraje de una mala semana. Los cambios de modelo se hacen con muestra, en frío, y se prueban como versión nueva (de vuelta a la Lección 3).
- No se salta porque la semana fue buena. Las semanas buenas también esconden violaciones que salieron gratis.

---

## Lección 7 — Cierre de la guía: cómo seguir aprendiendo

Llegaste al final de los 10 volúmenes. Esto es lo que queda, en orden:

**1. El conocimiento ya no es tu cuello de botella.** Sabes estructura, liquidez, conceptos ICT, riesgo, psicología y cómo probar un modelo. Lo que separa de aquí en adelante no es otro concepto nuevo: es EJECUCIÓN repetida del mismo modelo, con journal, durante meses.

**2. Aprende en ciclos, no en maratones de contenido.**
El ciclo que funciona: **aprender una pieza → escribirla como regla → probarla (backtest/forward) → ejecutarla → evaluarla con datos → ajustar UNA cosa.** Ver 40 videos sin completar un ciclo no mueve nada; un ciclo completo con un solo concepto, sí.

**3. Protege el capital mientras aprendes.** Tamaño pequeño o práctica mientras el modelo no tenga muestra. La matrícula de este oficio se paga en pérdidas de aprendizaje: tu trabajo es que esa matrícula sea barata (0.5%–1% por trade, límites diarios), no gratis a fuerza de suerte ni cara a fuerza de impulso.

**4. Tu journal es tu maestro personal.** Los libros y videos enseñan lo general. Tu journal te enseña a TI: tus horas malas, tus emociones caras, tus violaciones repetidas. Dentro de seis meses, tu mejor material de estudio va a ser tu propio registro.

**5. Comunidad con criterio.** Comparte y aprende con otros, pero mide todo consejo — venga de quien venga — contra tus datos. Nadie conoce tu muestra como tú. Desconfía de quien prometa resultados, atajos o "el indicador secreto": en esta guía aprendiste que la ventaja se demuestra con expectancy sobre muestra suficiente, no con capturas de pantalla.

**6. La meta real.** No es "no perder nunca" — eso no existe. La meta es un proceso que puedas repetir en tus días buenos y en tus días malos: mismo modelo, mismo riesgo, mismo registro. La consistencia no se siente como emoción. Se siente como rutina. Y se construye exactamente así: un día de rutina a la vez.

> Tu yo tranquilo ya escribió las reglas. Tu trabajo en vivo es ser el empleado que las ejecuta. El jefe (la evaluación semanal) revisa los números. Cuando esos tres papeles están claros, el trading deja de ser una montaña rusa emocional y se convierte en lo que debe ser: un oficio que se practica, se mide y se mejora.

**Esto es JRPR: criterio propio, riesgo primero, y nada de depender de señales ajenas.**

---

## ✍️ TU ESPACIO DE ESTUDIO

**1. Escribe tu modelo en formato tarjeta (versión 1). Usa la plantilla de la Lección 1 y tus palabras:**

Contexto que busco: __________________________________________________________

Zona de liquidez que espero: _________________________________________________

Mi confirmación de entrada: __________________________________________________

Stop y target (regla general): ________________________________________________

Riesgo por trade y límites: ___________________________________________________

**2. ESCRIBE TU CHECKLIST PRE-TRADE (el tuyo, basado en la Lección 2):**

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

[ ] ________________________________________________________________________

**3. Un modelo gana 65% de las veces, con ganancia promedio de +0.5R y pérdida promedio de −1R. Calcula su expectancy y di si "funciona" según los números:**

________________________________________________________________________

________________________________________________________________________

**4. Explica con tus palabras la diferencia entre backtest y forward test, y por qué necesitas los dos:**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**5. Describe tu rutina "después de la sesión". ¿Qué vas a hacer en esos 15–20 minutos?**

________________________________________________________________________

________________________________________________________________________

**6. En tu evaluación semanal, ¿cuál es la comparación que más enseña y por qué solo se hace UN ajuste por semana?**

________________________________________________________________________

________________________________________________________________________

**7. Tu compromiso de cierre: escribe la frase que te vas a repetir cuando quieras saltarte el proceso.**

________________________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

**1.** En el modelo unificado, el orden correcto de la cadena es:
a) Entrada → contexto → riesgo → liquidez
b) Contexto → zona de liquidez → confirmación → entrada definida → riesgo calculado
c) Riesgo → FOMO → entrada → contexto
d) Confirmación → entrada → buscar el contexto después

**2.** Si falta UNA condición de tu modelo pero "se ve casi perfecto", lo correcto es:
a) Entrar con mitad de tamaño
b) Entrar igual, porque casi cuenta
c) No operar: si falta un eslabón, no hay trade del modelo
d) Mover el stop pa' compensar

**3.** ¿Cuál de estas acciones INVALIDA un backtest?
a) Registrar todos los trades con sus costos
b) Cambiar las reglas a mitad de la prueba y seguir contando los trades anteriores
c) Probar en días de tendencia y de rango
d) Usar el modo replay avanzando vela por vela

**4.** Un modelo tiene win rate 40%, ganancia promedio +2.5R, pérdida promedio −1R. Su expectancy es:
a) −0.4R
b) 0R
c) +0.4R
d) +2.5R

**5.** Un modelo gana el 70% de los trades. ¿Puedes concluir que funciona?
a) Sí, 70% es un win rate excelente
b) No: sin la ganancia y pérdida promedio (expectancy) el win rate solo no dice si gana o pierde dinero
c) Sí, si fueron 10 trades
d) Solo si el drawdown fue grande

**6.** Respuesta corta: ¿Por qué una muestra de menos de ~30 trades no sostiene casi ninguna conclusión sobre un modelo?

________________________________________________________________________

________________________________________________________________________

**7.** El forward test se diferencia del backtest en que:
a) Usa datos pasados con el gráfico completo visible
b) Ejecuta el modelo con precio en vivo (práctica/demo), sin ver el futuro
c) No requiere registrar los trades
d) Solo lo hacen los profesionales

**8.** En tu rutina DESPUÉS de la sesión, lo principal que te calificas es:
a) Cuánto dinero ganaste
b) Tu ejecución del proceso (si seguiste el plan), no solo el P&L
c) Cuántos trades tomaste
d) Si acertaste la dirección del día

**9.** Respuesta corta: En la evaluación semanal calculas por separado el resultado de los trades "del modelo" y los "inventos". ¿Qué suele revelar esa comparación?

________________________________________________________________________

________________________________________________________________________

**10.** "Overfitting" (sobreajuste) significa:
a) Operar demasiados días seguidos
b) Ajustar las reglas hasta que calzan perfecto con el pasado, creando un modelo que memorizó datos viejos y suele fallar en vivo
c) Usar un stop demasiado ancho
d) Tener demasiados trades en la muestra

---

---

## ⚠️ CLAVE DE RESPUESTAS — no mires hasta terminar

**1. b)** Contexto (pa' dónde) → liquidez (dónde mirar) → confirmación ICT (cuándo) → entrada/stop/target definidos → tamaño calculado desde el riesgo. Cada eslabón depende del anterior.

**2. c)** Un modelo es la cadena completa. "Casi" no es una categoría del modelo: entrar sin una condición es un invento, y los inventos se evalúan (y suelen pagarse) aparte.

**3. b)** Cambiar las reglas a mitad convierte la prueba en narración: los trades anteriores pertenecen a otra versión. Si cambias una regla, nace una versión nueva y la muestra se reinicia. Las demás opciones (a, c, d) son prácticas correctas.

**4. c) +0.4R.** (0.40 × 2.5) − (0.60 × 1.0) = 1.0 − 0.6 = +0.4R por trade, antes de costos, en esa muestra.

**5. b)** Con win rate 70% pero ganancias promedio de +0.25R y pérdidas de −1R, la expectancy es −0.125R: gana seguido y pierde dinero. Un modelo "funciona" cuando su expectancy es positiva tras costos, sobre muestra suficiente, con un drawdown soportable.

**6.** Porque con tan pocos trades el resultado lo domina la suerte: que dos o tres resultados cambien mueve el win rate 10+ puntos, y un win rate medido de 55% en 30 trades es estadísticamente compatible con un modelo sin ventaja (~40% real). No hay base pa' distinguir habilidad de azar.

**7. b)** El backtest prueba las reglas contra el pasado; el forward test prueba si TÚ puedes ejecutarlas en vivo, sin retrospectiva. Un modelo puede pasar uno y fallar el otro.

**8. b)** El P&L de un día depende en parte del azar; tu ejecución es lo que controlas y lo que se repite. Día con pérdida y ejecución A = buen trabajo; día con ganancia y ejecución F = mala práctica con suerte.

**9.** Suele revelar que los trades del modelo cargan los resultados (o al menos pierden poco y controlado), mientras los inventos concentran las pérdidas grandes y las violaciones — es decir, que el problema principal no es el modelo sino la ejecución fuera de él, y le pone número en R a esa diferencia.

**10. b)** El sobreajuste nace de ajustar parámetros una y otra vez contra los mismos datos pasados: el modelo aprende el ruido de ese periodo. Defensas: reglas simples, pocos parámetros, y validar en datos no usados pa' ajustar (y luego forward test).

---

*Fuentes consultadas pa' este volumen (verificadas en línea): Tradelyze, "Overfitting and Sample Size: How Many Trades You Need"; For Traders, "Backtesting Strategies That Actually Work"; Mubite/Systest, "How to Backtest a Trading Strategy" (muestra, costos, forward testing); WiseApple, "How Many Trades Do You Need to Trust a Backtest?"; Signal Pilot, TradeLens y TraderSight — fórmula de expectancy y múltiplos R; ForexBite y TradingMetrics — journaling y revisión semanal. Las fórmulas de expectancy y breakeven coinciden entre todas las fuentes consultadas.*

*Fin del Volumen 10 — Fin de la Guía de Lenguaje del Trading (Grados 1–10).*
