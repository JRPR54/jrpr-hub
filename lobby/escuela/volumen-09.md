# VOLUMEN 9 — Riesgo y Psicología
## Grado 9 · Guía de Lenguaje del Trading

> **Aviso claro desde el principio:** Esto es material educativo. Nada de lo que leas aquí es una promesa de ganancias ni una recomendación de trades. El trading de futuros (NQ, MNQ, GC) conlleva riesgo real de pérdida. El objetivo de este volumen es que entiendas la matemática del riesgo y te conozcas a ti mismo como trader.

---

## Por qué este volumen va ANTES que cualquier estrategia nueva

Puedes tener la mejor lectura de estructura y liquidez del mundo. Si tu riesgo está mal calculado, una sola semana mala te saca del juego.

La mayoría de los traders no quiebran por no saber entrar. Quiebran por:

- Arriesgar demasiado en un solo trade.
- No tener un límite diario escrito.
- Dejar que la emoción decida el tamaño de la posición.

Este volumen es el freno y el cinturón de seguridad. Sin esto, lo demás no sirve.

---

## Lección 1 — El riesgo manda: primero proteges, después buscas

**En cristiano:** Antes de preguntar "¿cuánto puedo ganar?", la pregunta correcta es "¿cuánto puedo perder si sale mal?".

Todo trade tiene tres piezas que se definen ANTES de entrar:

1. **Entrada** — dónde entras.
2. **Stop** — dónde la idea queda invalidada (si el precio llega ahí, la idea estaba mal y sales).
3. **Tamaño** — cuántos contratos, calculado desde el stop, nunca al revés.

El error clásico es hacerlo al revés: elegir los contratos primero ("voy con 2 NQ porque sí") y después ver dónde cabe el stop. Así el mercado decide tu riesgo, no tú.

**Regla de oro:** El stop nace de la estructura del gráfico (donde la idea se invalida). El tamaño nace del stop. Nunca al contrario.

---

## Lección 2 — Position sizing: la fórmula que nunca cambia

**Position sizing** = calcular cuántos contratos vas a operar para que, si el stop se toca, pierdas exactamente la cantidad que decidiste arriesgar. Ni un dólar más.

### La fórmula (es la misma siempre)

```
Contratos = Riesgo en dólares ÷ Riesgo por contrato

Riesgo por contrato = Distancia del stop (en puntos) × Valor por punto del contrato
```

### Valores por punto que tienes que saber de memoria

| Contrato | Valor por punto | Valor por tick |
|---|---|---|
| NQ (E-mini Nasdaq-100) | $20 por punto | $5 (tick = 0.25) |
| MNQ (Micro Nasdaq-100) | $2 por punto | $0.50 |
| GC (Oro) | $100 por cada $1.00 de movimiento | $10 (tick = $0.10) |
| MGC (Micro Oro) | $10 por cada $1.00 de movimiento | $1 |

*(Specs oficiales de CME Group: NQ = $20 × índice; MNQ = $2 × índice; GC = 100 onzas troy, tick $0.10 = $10; MGC = 10 onzas, tick $0.10 = $1. Cada micro es la décima parte de su contrato grande.)*

### Ejemplo 1 — Nasdaq (MNQ)

- Cuenta: $10,000
- Riesgo por trade: 1% = **$100**
- Tu stop está a 25 puntos de la entrada.
- Riesgo por contrato MNQ: 25 puntos × $2 = **$50**
- Contratos: $100 ÷ $50 = **2 MNQ**

Si el stop se toca, pierdes $100. Exactamente tu 1%. Sin sorpresas.

### Ejemplo 2 — El mismo trade en NQ (y por qué a veces NO se puede)

- Mismo stop de 25 puntos, pero en NQ: 25 × $20 = **$500 por contrato**.
- Tu riesgo es $100. $100 ÷ $500 = 0.2 contratos. **Eso no existe.**
- Conclusión: con ese stop y ese riesgo, el trade es en MNQ o no es. Forzar 1 NQ sería arriesgar 5% en un trade, cinco veces tu regla.

### Ejemplo 3 — Oro (MGC)

- Cuenta: $10,000. Riesgo 1% = $100.
- Stop en el oro a $4.00 de distancia (ej. entras en 2650.0, stop en 2646.0).
- Riesgo por contrato MGC: $4.00 × $10 = **$40**
- Contratos: $100 ÷ $40 = 2.5 → **redondeas hacia ABAJO: 2 MGC** (riesgo real: $80).

### Las dos reglas del cálculo

1. **Siempre redondea hacia abajo.** Redondear hacia arriba convierte tu regla de 1% en 1.25% sin darte cuenta.
2. **El cálculo se hace con el stop real**, el de tu invalidación — no con un stop "inventado" más corto pa' que quepan más contratos. Eso es hacerte trampa a ti mismo.

---

## Lección 3 — ¿Cuánto arriesgar por trade? El rango 0.5% – 1%

La práctica estándar que enseñan las fuentes de gestión de riesgo es **riesgo fijo porcentual**: arriesgar siempre el mismo porcentaje de la cuenta en cada trade, comúnmente entre **0.5% y 2%**, con **1% como punto de partida habitual** para quien está aprendiendo.

¿Por qué porcentaje fijo y no dólares fijos?

- Si arriesgas siempre $200 fijos y tu cuenta baja de $10,000 a $5,000, esos $200 pasan de ser 2% a ser 4%. El riesgo crece justo cuando menos puedes perder.
- Con porcentaje fijo pasa lo contrario: si la cuenta baja, el riesgo en dólares baja solo. El sistema se protege a sí mismo.

### La matemática de las rachas perdedoras

Las rachas malas llegan. No es pesimismo, es estadística. Mira lo que cuesta una racha de 10 pérdidas seguidas según tu riesgo por trade:

| Riesgo por trade | Después de 10 pérdidas seguidas | Ganancia necesaria pa' recuperar |
|---|---|---|
| 0.5% | −4.9% aprox. | +5.2% aprox. |
| 1% | −9.6% | +10.6% |
| 2% | −18.3% | +22.4% |
| 5% | −40.1% | +67% |

*(Cálculo: racha = 1 − (1 − riesgo)^n. A 1% por trade, 10 pérdidas seguidas dejan la cuenta en 0.99^10 ≈ 90.4%.)*

Fíjate en la fila del 5%: la misma racha que a 1% es un mal mes, a 5% es un hoyo del que cuesta salir. **La racha no la controlas tú. El riesgo por trade, sí.**

> Si estás en cuenta de fondeo (evaluación o funded), hay un techo extra: el límite de drawdown de la firma. Ahí el riesgo por trade suele tener que ser todavía más conservador, porque el límite que importa no es quebrar tu cuenta: es no violar la regla de la firma.

---

## Lección 4 — R:R y los múltiplos R: el idioma de tus resultados

### ¿Qué es "R"?

**R = la cantidad que arriesgas en un trade.** Es tu unidad de medida personal.

- Si arriesgas $100 en un trade, entonces 1R = $100.
- Si ganas $200 en ese trade, ganaste **+2R**.
- Si pierdes lo planeado, perdiste **−1R**.
- Si pierdes MÁS de lo planeado (moviste el stop, saliste tarde), perdiste **−1.5R, −2R…** y eso queda registrado como lo que es: una violación.

### ¿Por qué medir en R y no en dólares?

Porque los dólares engañan. Ganar $400 arriesgando $100 (+4R) no es lo mismo que ganar $400 arriesgando $2,000 (+0.2R), aunque el número en la pantalla sea igual. Medir en R hace comparables todos tus trades, cambie el tamaño de tu cuenta o el instrumento (NQ hoy, oro mañana).

### Relación riesgo:beneficio (R:R)

Es la comparación entre lo que arriesgas y lo que buscas ganar, definida ANTES de entrar:

- Stop a 20 puntos, target a 40 puntos → R:R de **1:2** (arriesgas 1 pa' buscar 2).
- Stop a 20 puntos, target a 20 puntos → **1:1**.
- Stop a 30 puntos, target a 15 puntos → **1:0.5** (arriesgas más de lo que buscas — cuidado con estos).

### El win rate que necesitas pa' no perder (breakeven)

Aquí está la tabla que tumba el mito de "tengo que ganar casi siempre":

| Tu R:R promedio | Win rate mínimo pa' quedar empate |
|---|---|
| 1:1 | 50% |
| 1:1.5 | 40% |
| 1:2 | 33.3% |
| 1:3 | 25% |

*(Fórmula: breakeven = 1 ÷ (1 + R:R). Con 1:2 → 1 ÷ 3 = 33.3%.)*

**En cristiano:** con un R:R de 1:2 puedes perder 6 de cada 10 trades y todavía estar cerca del empate. Ganar "mucho" no es lo mismo que ganar dinero. Lo que importa es la combinación de cuánto ganas cuando ganas y cuánto pierdes cuando pierdes.

Ojo: esto es antes de comisiones y slippage. En la vida real necesitas un poco más que el breakeven teórico, porque cada trade cuesta.

---

## Lección 5 — Drawdown: la bajada y su matemática cruel

### ¿Qué es el drawdown?

El **drawdown** es la caída de tu cuenta desde su punto más alto (el pico) hasta el punto más bajo que sigue, medida en porcentaje.

- Tu cuenta llegó a $12,000 y bajó a $9,600 → drawdown = (12,000 − 9,600) ÷ 12,000 = **20%**.
- El **drawdown máximo** es la caída pico-a-valle más grande en un periodo. Es el número que usan las firmas de fondeo pa' decidir si sigues o no sigues.

### La tabla que tienes que ver con tus propios ojos

Recuperarse NO es simétrico. Perder X% exige ganar MÁS de X% pa' volver al pico, porque ahora trabajas con menos capital:

| Si pierdes… | Te queda… | Necesitas ganar… pa' volver |
|---|---|---|
| 5% | 95% | +5.3% |
| 10% | 90% | +11.1% |
| 20% | 80% | +25% |
| 25% | 75% | +33.3% |
| 30% | 70% | +42.9% |
| 40% | 60% | +66.7% |
| 50% | 50% | +100% |
| 75% | 25% | +300% |

*(Fórmula verificada en múltiples fuentes: ganancia necesaria = pérdida ÷ (1 − pérdida). Ej.: 0.25 ÷ 0.75 = 33.3%.)*

Léela despacio. Perder 50% no es "la mitad del camino": es tener que DOBLAR lo que te queda. Perder 75% es tener que cuadruplicarlo. Por eso la primera regla del trading no es ganar: es **no cavar hoyos profundos**.

### Cómo se sale de un drawdown (la forma correcta)

1. **No subas el riesgo pa' "recuperar rápido".** Eso convierte un drawdown manejable en uno terminal. Es la trampa #1.
2. **Baja el riesgo temporalmente** (ej. de 1% a 0.5%) mientras recuperas ritmo y confianza. Operas más liviano, no más pesado.
3. **Vuelve a tu proceso, no a tu resultado.** El drawdown se sale trade a trade, con tu modelo, no con un "trade salvador".
4. **Revisa el journal** (Lección 8): ¿el drawdown vino del mercado o de violaciones tuyas? Son dos problemas distintos con dos soluciones distintas.

---

## Lección 6 — Reglas de riesgo escritas: tus límites no se negocian en vivo

Una regla que solo existe en tu cabeza deja de existir cuando llega la emoción. Por eso se escriben, en papel o en un documento que veas antes de operar.

### Los cuatro límites básicos

1. **Límite por trade:** tu riesgo máximo por operación (ej. 0.5%–1%). Sale de la Lección 3.
2. **Límite diario de pérdida:** cuando lo tocas, APAGAS por hoy. Una referencia común es **3R** (tres veces tu riesgo por trade). Día malo cerrado en −3R es un mal día; sin límite, ese mismo día puede terminar en −10R.
3. **Límite de trades por día:** un número máximo (ej. 3–5 setups de calidad). Pasado ese número, lo que sigue casi nunca es tu modelo: es aburrimiento o euforia.
4. **Regla de pausa tras pérdidas corridas:** después de 2 pérdidas seguidas, pausa obligatoria fuera de la pantalla (15 minutos mínimo). Después de 3, evalúa seriamente si hoy es tu último trade.

### Reglas de comportamiento que protegen los números

- **Stop colocado al entrar** (orden bracket/stop en la plataforma), no "mental". Un stop mental en el Nasdaq, que se mueve rápido, es una promesa que la emoción rompe.
- **El stop solo se mueve a favor** (a breakeven o a proteger ganancia) si tu plan lo dice. Nunca se aleja pa' "darle espacio".
- **Nada de añadir a una posición perdedora** salvo que sea parte escrita de tu modelo con riesgo total calculado desde antes (ver Lección 7).
- **Si rompes una regla, se anota y se cierra el día.** No se "compensa" operando más.

### ¿Por qué funciona escribirlas?

Porque la decisión la toma tu yo tranquilo, con la cabeza fría, ANTES de la sesión. En vivo, tu trabajo ya no es decidir: es EJECUTAR lo que tu yo tranquilo decidió. Son dos trabajos distintos y no se pueden hacer a la vez bajo presión.

---

## Lección 7 — Los errores emocionales: conócelos por su nombre

Estos errores no le pasan a "los malos traders". Le pasan a todo el mundo. La diferencia es quién los reconoce en el momento y quién los paga enteros.

### 1. FOMO (Fear Of Missing Out — miedo a quedarte fuera)

**Cómo se siente:** El precio se disparó sin ti. "Si no entro ahora, me lo pierdo."
**Qué pasa de verdad:** Entras tarde, lejos de tu zona, con un stop enorme o sin stop. Ya no es tu setup: es una persecución.
**Ejemplo:** El NQ sube 80 puntos en 5 minutos tras una noticia. Entras largo en el techo "porque sigue subiendo". Retrocede 30 puntos en un minuto y te saca con una pérdida que nunca planeaste.
**Antidoto:** Tu entrada es tu trigger planeado o no hay trade. El mercado da setups todos los días; el que se fue, se fue. Anota en el journal: "FOMO = señal de parar, no de entrar."

### 2. Revenge trading (operar por venganza)

**Cómo se siente:** Acabas de perder. "El mercado me la debe. La recupero ahora."
**Qué pasa de verdad:** Entras sin setup, a veces con más tamaño, pa' borrar la pérdida anterior. La segunda pérdida suele ser más grande que la primera.
**Ejemplo:** Pierdes −1R en el oro. A los dos minutos entras otra vez, doble tamaño, sin estructura a favor. Pierdes −2R más. El día pasó de −1R a −3R sin un solo trade de tu modelo.
**Antidoto:** Pausa obligatoria tras cada pérdida (Lección 6). El mercado no te debe nada; no sabe que existes. Recuperar es un proceso de días, no de minutos.

### 3. Promediar a la baja sin plan

**Cómo se siente:** "Está más barato ahora. Si compro más, mi promedio mejora y salgo empate con menos movimiento."
**Qué pasa de verdad:** Estás añadiendo tamaño a una idea que el mercado ya está invalidando. Cada entrada nueva aumenta el riesgo total, y el stop "mental" se sigue alejando. Una pérdida planeada de 1R se convierte en 3R, 4R, 5R…
**La diferencia clave:** Añadir a una posición SOLO es legítimo si estaba escrito en el plan ANTES de la primera entrada, con el riesgo TOTAL de todas las entradas sumadas dentro de tu límite por trade. Si lo decidiste mientras ibas perdiendo, no es estrategia: es negación.
**Antidoto:** Una entrada, un riesgo, un stop. Si la idea se invalidó, se cierra. Punto.

### 4. Mover el stop

**Cómo se siente:** El precio se acerca a tu stop. "Si lo bajo un poco más, seguro rebota."
**Qué pasa de verdad:** Convertiste una pérdida de −1R en una de −2R o −3R. Y si "funciona" una vez, aprendes el peor hábito posible: que violar la regla paga.
**Antidoto:** El stop se coloca donde la idea se invalida, y ahí se queda. Si te sacan, el trade cumplió su función: te dijo que la idea no era. Pagar 1R por esa información es el negocio.

### 5. Sobreoperar después de ganar

**Cómo se siente:** Vas +2R en el día. Te sientes fino, "leyendo el mercado". 
**Qué pasa de verdad:** La confianza se convierte en exceso de confianza. Bajas el filtro, tomas setups mediocres, subes el tamaño "porque hoy es mi día". Muchos días verdes terminan en rojo así.
**Antidoto:** Tu límite de trades y tu riesgo por trade no cambian porque vayas ganando. Un día verde se protege igual que se protege una cuenta: con reglas.

### 6. Cerrar ganadores muy temprano / aguantar perdedores demasiado

Es el patrón gemelo: el miedo te saca rápido de lo que gana ("aseguro esto antes de que se vaya") y la esperanza te deja pegado en lo que pierde ("ya mismo se da la vuelta"). El resultado: ganadores de +0.3R y perdedores de −2R. Con esa matemática, ni un win rate alto te salva (recuerda la tabla de la Lección 4).
**Antidoto:** Salidas definidas antes de entrar. Ni el miedo ni la esperanza administran trades; el plan sí.

---

## Lección 8 — El journal: tu espejo con números

### ¿Qué es y pa' qué sirve?

El **journal** es el registro escrito de cada trade: los datos, el resultado y — esto es lo que casi todo el mundo se salta — **tu proceso y tu estado mental**.

Sin journal, tu memoria edita la historia: recuerda las ganadas bonitas y borra las violaciones. Con journal, los patrones aparecen solos después de 30–50 trades. No puedes corregir lo que no puedes ver.

### Qué registrar en CADA trade

**Los datos (el qué):**
- Fecha y hora
- Instrumento (NQ/MNQ/GC/MGC) y dirección (largo/corto)
- Entrada, stop y target planeados
- Tamaño (contratos) y riesgo en dólares y en % 
- Salida y resultado en dólares **y en R**
- Comisiones (cuentan: salen de tu expectancy real)

**El proceso (el cómo):**
- ¿Era tu setup, sí o no? ¿Cuál era?
- ¿Seguiste el plan? Sí / No
- Si no: ¿qué cambiaste y por qué?

**La cabeza (el por qué):**
- Estado emocional al entrar (calma / ansiedad / FOMO / venganza / euforia), en una palabra o escala 1–5
- ¿Violaste alguna regla? ¿Cuál?
- Nota de ejecución: califícate por PROCESO, no por resultado (A = ejecuté mi plan completo, aunque pierda; F = operé sin plan, aunque gane)

> **Frase que vale oro:** Un trade perdedor con ejecución A es un buen trade. Un trade ganador con ejecución F es un mal trade que tuviste suerte. El journal que premia resultados enseña suerte; el que premia proceso enseña disciplina.

### Qué buscar cuando revisas (patrones típicos que revela un journal)

- "Mis 8 trades marcados FOMO: 8 perdedores." → El FOMO deja de ser una entrada y pasa a ser tu señal de apagar.
- "Mis pérdidas donde moví el stop promedian −2.8R contra −1R normal." → Una sola violación te cuesta casi el triple.
- "Gano en la primera hora y devuelvo todo después de las 11am." → Tu problema no es el modelo: es tu horario.

Nada de eso se ve sin registro. Todo eso se ve con registro.

### Cómo empezar sin ahogarte

No necesitas software caro. Una libreta o una hoja de cálculo con las columnas de arriba basta. La regla es simple: **trade que no se anota, trade que no cuenta como práctica.** Anota al cerrar cada trade, no al final del día de memoria.

---

## Lección 9 — Cómo construir TUS reglas personales

Las reglas genéricas ayudan, pero las que de verdad te protegen son las tuyas, porque nacen de TUS errores registrados. El proceso es así:

**Paso 1 — Mira tu historial honesto.** ¿Dónde se te ha ido el dinero de verdad? ¿Promediando? ¿Sobreoperando en verde? ¿Sin stop? Tu error más caro es tu primera regla.

**Paso 2 — Escribe la regla en formato "SI… ENTONCES…".** Las reglas vagas no se cumplen. Compara:
- ❌ "Voy a tener más disciplina."
- ✅ "SI pierdo 2 trades seguidos, ENTONCES me levanto 15 minutos y no opero hasta revisar mi checklist."
- ✅ "SI toco mi límite diario de −3R, ENTONCES cierro la plataforma y no vuelvo a abrirla hoy."
- ✅ "SI siento el impulso de entrar porque el precio 'se me va', ENTONCES es FOMO: no entro y lo anoto."

**Paso 3 — Pocas reglas, imposibles de malinterpretar.** 5–7 reglas claras protegen más que 30 reglas "más o menos". Cada regla debe poder verificarse con un sí o un no.

**Paso 4 — Consecuencia definida.** ¿Qué pasa si la rompes? Ejemplos usados por traders disciplinados: cerrar el día, bajar el riesgo a la mitad la próxima sesión, o no operar en vivo hasta completar X trades en práctica siguiendo el plan. La consecuencia se decide en frío, igual que la regla.

**Paso 5 — Revísalas con datos, no con coraje.** Cada semana (Volumen 10), el journal te dice qué regla se rompió y cuánto costó. Ajustas la regla con evidencia, no con frustración del momento.

> **Accountability honesta:** La regla no te hace disciplinado por arte de magia. La regla te da algo concreto contra qué medirte. La disciplina es cumplirla el día que menos quieres cumplirla — ese día es cuando vale.

---

## ✍️ TU ESPACIO DE ESTUDIO

**1. Explica con tus palabras qué es position sizing y por qué el tamaño se calcula DESDE el stop y no al revés.**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**2. Haz este cálculo a mano:** Cuenta de $5,000, riesgo 1% por trade, trade en MNQ con stop a 20 puntos. ¿Cuántos contratos? Muestra los pasos.

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**3. Tu cuenta cae 25%. ¿Qué ganancia necesitas pa' volver al pico? ¿Por qué no es 25%?**

________________________________________________________________________

________________________________________________________________________

**4. Describe la última vez que sentiste FOMO, revenge trading o ganas de promediar a la baja. ¿Qué pasó y qué te costó (en $ o en R, si lo sabes)?**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

**5. ESCRIBE TUS REGLAS PERSONALES DE RIESGO (formato SI… ENTONCES…):**

Mi riesgo máximo por trade es: ____________ % de mi cuenta.

SI ____________________________________________________________________

ENTONCES ______________________________________________________________

SI ____________________________________________________________________

ENTONCES ______________________________________________________________

SI ____________________________________________________________________

ENTONCES ______________________________________________________________

Mi límite diario de pérdida es: ____________ (en R o en $). Cuando lo toco, yo:

________________________________________________________________________

Mi máximo de trades por día es: ____________

Mi consecuencia si rompo una regla es:

________________________________________________________________________

**6. ¿Qué vas a registrar en tu journal a partir de ahora? Escribe tu lista mínima.**

________________________________________________________________________

________________________________________________________________________

________________________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

**1.** En position sizing, el orden correcto es:
a) Elegir contratos → buscar entrada → poner stop donde quepa
b) Definir stop según la invalidación → calcular contratos desde el riesgo
c) Entrar primero y calcular después
d) Usar siempre el mismo número de contratos

**2.** Cuenta de $10,000, riesgo 1%, stop de 25 puntos en MNQ ($2/punto). ¿Cuántos contratos tocan?
a) 1
b) 2
c) 4
d) 5

**3.** Con el mismo stop de 25 puntos pero en NQ ($20/punto) y el mismo riesgo de $100, la conclusión correcta es:
a) Operar 1 NQ y aceptar el riesgo
b) El trade no cabe en NQ con ese riesgo; es MNQ o no es
c) Mover el stop a 5 puntos pa' que quepa el NQ
d) Subir el riesgo a 5% solo por esta vez

**4.** Arriesgas $150 en un trade y ganas $300. Tu resultado en R es:
a) +0.5R
b) +1R
c) +2R
d) +3R

**5.** Si tu R:R promedio es 1:2, ¿qué win rate necesitas pa' quedar empate (antes de costos)?
a) 50%
b) 66%
c) 33.3%
d) 25%

**6.** Tu cuenta perdió 50%. Pa' volver al punto de partida necesitas ganar:
a) 50%
b) 75%
c) 100%
d) 150%

**7.** Respuesta corta: ¿Por qué se redondea el número de contratos siempre hacia ABAJO en position sizing?

________________________________________________________________________

**8.** ¿Cuál de estas es la descripción correcta de "promediar a la baja sin plan"?
a) Añadir a una posición ganadora según el plan
b) Añadir tamaño a una posición perdedora, decidido en el momento, aumentando el riesgo total sin haberlo calculado antes
c) Cerrar la mitad de la posición en el target
d) Bajar el riesgo por trade después de una racha mala

**9.** Respuesta corta: Nombra DOS cosas que debe incluir un journal además de entrada, salida y resultado en dólares.

________________________________________________________________________

________________________________________________________________________

**10.** Después de 2 pérdidas seguidas sientes el impulso de entrar de nuevo "pa' recuperarte". Eso se llama ____________ y la respuesta correcta según este volumen es ____________.

---

---

## ⚠️ CLAVE DE RESPUESTAS — no mires hasta terminar

**1. b)** El stop nace de donde la idea se invalida; el tamaño se calcula desde ese stop y tu riesgo fijo. Elegir contratos primero deja que el mercado decida tu riesgo.

**2. b) 2 contratos.** Riesgo = 1% de $10,000 = $100. Riesgo por contrato = 25 × $2 = $50. $100 ÷ $50 = 2 MNQ.

**3. b)** En NQ el riesgo por contrato sería 25 × $20 = $500, cinco veces tu presupuesto de $100. No se fuerza el instrumento grande ni se "ajusta" el stop pa' justificarlo: se usa el micro o se pasa el trade.

**4. c) +2R.** R = $150 (lo arriesgado). $300 ÷ $150 = 2R.

**5. c) 33.3%.** Breakeven = 1 ÷ (1 + 2) = 33.3%. Con R:R 1:2 no necesitas ganar la mayoría de los trades.

**6. c) 100%.** Ganancia necesaria = pérdida ÷ (1 − pérdida) = 0.50 ÷ 0.50 = 100%. Te queda la mitad del capital y tiene que doblarse.

**7.** Porque redondear hacia arriba arriesga MÁS que tu porcentaje definido (ej. 2.4 contratos → 3 convierte un riesgo de 1% en ~1.25%). El redondeo hacia abajo mantiene el riesgo real en o por debajo de tu regla.

**8. b)** La clave es "sin plan y decidido en el momento": el riesgo total crece sin haber sido calculado ni aprobado por tu yo en frío. Añadir según un plan escrito, con riesgo total dentro del límite, es otra cosa.

**9.** Cualquiera dos de: resultado en R (no solo dólares); si seguiste el plan (sí/no) y qué cambiaste; estado emocional al entrar (FOMO, venganza, calma…); reglas violadas; calificación de ejecución por proceso (A–F); setup usado; comisiones. El journal sin proceso ni emoción no revela tus patrones.

**10. Revenge trading (operar por venganza);** aplicar tu regla escrita: pausa obligatoria fuera de la pantalla (y si tocas el límite diario, cerrar el día). La recuperación es un proceso de días con tu modelo, no un trade impulsivo.

---

*Fuentes consultadas pa' este volumen (verificadas en línea): CME Group — specs de contrato NQ/MNQ/GC/MGC (vía tablas de tick value contrastadas en Tarrow Futures y ForexDemo); The5ers, "Position Sizing in Futures"; Edgoro, "Position sizing and the 1% rule"; ExpectancyIQ, "How Much Should You Risk Per Trade?"; GB Capital y TMGM — matemática de drawdown y recuperación; PipGem, "Trading Psychology & Trading Journal Guide"; ForexBite y TradingMetrics — qué registrar en un journal de trading.*

*Fin del Volumen 9 · Sigue el Volumen 10: El plan completo.*

════════════════════════════════════════
