# VOLUMEN 6 — ICT básico: FVG y los Blocks
## Grado 6

> **Guía de Lenguaje de Trading — JRPR**
> Todo esto es **educativo**. No es una señal, no es una promesa de ganancia y no sustituye tu plan de riesgo. En el Volumen 5 aprendiste **hacia dónde** suele ir el precio (las piscinas de liquidez). En este volumen aprendes **dónde** suele reaccionar cuando regresa: las zonas que ICT llama **PD Arrays** — el Fair Value Gap y la familia de los blocks.

---

## Antes de empezar: la idea en cristiano

Cuando el precio se mueve con fuerza, deja huellas:

- A veces se mueve **tan rápido** que deja un "hueco" sin negociar bien. Eso es un **Fair Value Gap**.
- A veces la huella es **la última vela en contra** justo antes del movimiento fuerte. Eso es un **Order Block**.
- A veces esa vela en contra **falla**: el precio la atraviesa y la zona cambia de bando. Ahí nacen el **Breaker Block** y el **Mitigation Block**.
- Y a veces la huella no es el cuerpo de la vela, sino **la mecha** que rechazó un nivel. Eso es un **Rejection Block**.

Una frase pa' todo el volumen:

> **Estas zonas no son magia ni garantías. Son sitios donde el precio ya demostró algo una vez, y por eso los marcamos pa' observar qué hace si regresa.**

Vas a ver dos palabras técnicas repetidas. Te las doy ahora, simple:

- **Desplazamiento (*displacement*):** un movimiento rápido y con fuerza en una dirección — velas de cuerpo grande, poco retroceso, que suele romper un nivel. Es la "firma" de que el movimiento fue en serio.
- **Romper estructura (BOS / MSS):** que el precio cierre más allá de un swing high o swing low importante. BOS = *break of structure*; MSS = *market structure shift* (cuando el rompimiento cambia la dirección). Sin rompimiento, muchas de estas zonas **no cuentan** como válidas.

---

## Lección 1 — Fair Value Gap (FVG): el hueco que dejó la velocidad

**Definición precisa:** Un Fair Value Gap es un **desequilibrio de precio en un patrón de 3 velas** donde la vela del medio se mueve tan rápido que **la mecha de la vela 1 y la mecha de la vela 3 no se tocan**. El espacio vacío entre esas dos mechas es el gap.

### Cómo se forma — paso a paso

Numera tres velas seguidas: **1, 2 y 3**.

- **Vela 1:** la de antes. Su extremo marca un borde del hueco.
- **Vela 2 (la del medio):** la vela de desplazamiento — cuerpo grande, movimiento rápido. Ella crea el desequilibrio.
- **Vela 3:** la de después. Su extremo contrario marca el otro borde del hueco.

**FVG alcista (bullish):**
- La vela 2 sube con fuerza.
- El **mínimo de la vela 3 queda POR ENCIMA del máximo de la vela 1**.
- El gap es el espacio entre el máximo de la vela 1 (abajo) y el mínimo de la vela 3 (arriba).

**FVG bajista (bearish):**
- La vela 2 baja con fuerza.
- El **máximo de la vela 3 queda POR DEBAJO del mínimo de la vela 1**.
- El gap es el espacio entre el mínimo de la vela 1 (arriba) y el máximo de la vela 3 (abajo).

Regla de verificación: **si las mechas de la vela 1 y la vela 3 se solapan, aunque sea un poco, NO hay FVG.** Se marca **de mecha a mecha**, no de cuerpo a cuerpo.

### Nombres ICT que vas a ver por ahí

- FVG alcista = **BISI** (*Buy-side Imbalance, Sell-side Inefficiency*): los compradores dominaron y las ventas apenas se llenaron en ese rango.
- FVG bajista = **SIBI** (*Sell-side Imbalance, Buy-side Inefficiency*): lo contrario.

No necesitas memorizar las siglas hoy; reconoce la foto.

### ¿Por qué importa? La idea del "relleno"

En cristiano: el precio pasó por ese rango **tan rápido que casi no hubo negocio ahí** — no hubo un intercambio "justo" (*fair*) entre compradores y vendedores. Por eso ICT lo llama hueco de *valor justo*.

La expectativa ICT es que el precio **tiende a regresar a ese hueco** pa' "rebalancearlo": negociar lo que quedó sin negociar. A eso se le dice **rellenar** o **mitigar** el gap:

- **Gap fresco (*fresh*):** nadie ha vuelto a él todavía.
- **Relleno parcial:** el precio entra al hueco pero no lo cruza completo.
- **Relleno completo (*filled*):** el precio llega hasta el borde contrario del hueco.

Dentro del gap hay un nivel que ICT mira mucho: el **50% del gap**, llamado **Consequent Encroachment (CE)** — en cristiano, "la mitad del hueco". Muchas reacciones ocurren cerca de esa mitad, y muchos traders consideran el gap "trabajado" cuando el precio llega al CE.

### Cómo se usa (lectura, no señal)

- Un FVG alcista dentro de un contexto alcista se observa como posible **zona de apoyo** en un retroceso: el precio baja al hueco y ahí se mira si reacciona.
- Un FVG bajista en contexto bajista, como posible **zona de resistencia** en un rebote.
- Un FVG sin rellenar en la dirección contraria también puede actuar como **destino**: si el precio cae, un FVG alcista viejo debajo puede ser la piscina/zona hacia la que se dirige (esto conecta con el Volumen 5: liquidez interna del rango).

### Cuándo un FVG pierde fuerza

- Si una vela **cierra con el cuerpo más allá del borde lejano** del gap (lo cruza completo cerrando del otro lado), muchos traders ICT lo consideran **invalidado**: el hueco dejó de actuar como apoyo/resistencia y puede cambiar de rol (eso tiene nombre propio en temas avanzados: *inversion FVG*; por ahora quédate con "gap atravesado = gap muerto como zona original").
- Que la **mecha** lo pinche no lo invalida por sí sola.
- **No todos los gaps se rellenan, ni se rellenan rápido.** En tendencias fuertes, el precio puede dejar gaps abiertos por días o no volver nunca. "Tiende a regresar" es una tendencia observada por la comunidad ICT, **no una ley ni una estadística probada**. Nunca compres solo porque "hay un gap abajo que tiene que llenarse".

### Ejemplo — Nasdaq (NQ), vela de 5 minutos

- Vela 1: máximo en 25,910.
- Vela 2: sale un dato, vela enorme que sube a 25,960.
- Vela 3: mínimo en 25,928.

Mínimo de la vela 3 (25,928) > máximo de la vela 1 (25,910) → hay FVG alcista entre **25,910 y 25,928**. Su CE (mitad) es 25,919. Si el precio retrocede luego a esa zona, esa es el área a observar — no una orden automática.

### Ejemplo — Oro (GC)

El oro cae fuerte tras una noticia: vela 1 con mínimo en 2,402.00; vela 2 cae hasta 2,388.00; vela 3 con máximo en 2,396.50. Como 2,396.50 < 2,402.00, hay FVG bajista entre 2,396.50 y 2,402.00. En un rebote, esa zona es candidata a resistencia **si el contexto sigue bajista**.

---

## Lección 2 — Order Block alcista: la última vela roja antes del despegue

**Definición precisa:** Un Order Block (OB) alcista es **la última vela que cerró hacia abajo (vela "en contra") justo antes de un movimiento fuerte hacia arriba con desplazamiento que rompe estructura**.

La idea ICT detrás: esa última vela en contra es donde, según la lectura de la metodología, se posicionó la compra fuerte antes de que el precio despegara. Por eso, si el precio **regresa** a esa vela, se observa como zona de posible apoyo.

### Cómo identificarlo — paso a paso

1. **Busca el movimiento fuerte primero.** Una subida con desplazamiento que **cierra más allá de un swing high anterior** (rompe estructura). Sin eso, no sigas: cualquier vela roja no es un order block.
2. **Regresa al origen del movimiento.** Justo antes de ese despegue, encuentra la **última vela que cerró hacia abajo**. Si hay varias velas en contra pegadas, se toma la última o se agrupa la serie completa como un solo block.
3. **Marca la zona.** Aquí las fuentes varían un poco y debes escoger UNA convención y usarla siempre:
   - **Rango completo:** del máximo al mínimo de la vela (incluye mechas). Zona más ancha, el precio la visita más.
   - **Solo cuerpos:** del borde más alto del cuerpo (apertura/cierre) al más bajo. Es la convención que varias guías ICT actuales prefieren; zona más fina.
4. **Marca el 50%: el Mean Threshold (MT).** La mitad del block. Es el nivel de control: los blocks de mejor calidad **no cierran con cuerpo más allá de su MT** cuando el precio regresa. Si el precio se mete profundo y cierra pasando la mitad, el block está **debilitado**; si lo atraviesa completo, falló (y puede convertirse en breaker/mitigation — Lecciones 4 y 5).

### Validación — el checklist de un OB que "cuenta"

Un order block de calidad, según el consenso de las fuentes ICT, cumple la mayoría de esto:

- ✅ Hubo **desplazamiento** al salir de él: velas grandes, rápidas, con poca superposición.
- ✅ El movimiento **rompió estructura** (cerró más allá de un swing anterior). *Sin rompimiento, no hay order block — hay solo una vela.*
- ✅ El desplazamiento dejó un **FVG** pegado al block (firma de urgencia del movimiento).
- ✅ Antes o durante su formación, el precio **tomó liquidez** (barrió un mínimo/máximo anterior — Volumen 5). El OB que nace después de un sweep es el clásico de ICT.
- ✅ Está **fresco**: el precio no ha regresado a mitigarlo todavía. Cada regreso lo va gastando.
- ✅ Está alineado con la **temporalidad mayor**: un OB alcista de 5 minutos en contra de una estructura bajista de 4 horas es una pelea que normalmente pierdes.

### Ejemplo — Nasdaq

El NQ barre el mínimo de la mañana (toma SSL), luego sube con dos velas de cuerpo grande y cierra encima del último swing high, dejando un FVG. La última vela que cerró hacia abajo justo antes de ese despegue, digamos entre 25,880 y 25,896, es el **order block alcista**. Su MT es 25,888. Si el precio retrocede luego a 25,896–25,880 y reacciona sin cerrar bajo el MT, el block "aguantó". Eso se observa; la decisión y el riesgo son tuyos y de tu plan.

---

## Lección 3 — Order Block bajista: la última vela verde antes de la caída

**Definición precisa:** Un Order Block bajista es **la última vela que cerró hacia arriba (vela "en contra") justo antes de un movimiento fuerte hacia abajo con desplazamiento que rompe estructura**.

Es el espejo exacto del alcista:

1. El precio cae con desplazamiento y **cierra debajo de un swing low anterior**.
2. La última vela que cerró **hacia arriba** antes de esa caída es el block.
3. Se marca con la misma convención que uses siempre (rango completo o cuerpos) y se marca su **Mean Threshold** (50%).
4. Si el precio **rebota** de vuelta a esa zona, se observa como posible **resistencia**.
5. Si regresa y **cierra con cuerpo por encima de su MT**, está debilitado; si lo atraviesa completo y cierra del otro lado, el block falló.

### Validación (el mismo checklist, en espejo)

- ✅ Desplazamiento bajista claro al salir del block.
- ✅ Rompimiento de estructura hacia abajo.
- ✅ FVG bajista dejado por el movimiento.
- ✅ Idealmente, antes hubo un **sweep de liquidez de arriba** (el precio tomó la BSL y luego cayó — la secuencia clásica del Volumen 5).
- ✅ Fresco (sin mitigar) y alineado con la temporalidad mayor.

### Ejemplo — Oro

El oro pincha encima del máximo del día anterior (toma BSL), no aguanta, y cae con desplazamiento cerrando debajo del mínimo reciente, dejando un FVG bajista. La última vela que cerró hacia arriba antes de la caída, entre 2,410.00 y 2,413.50, es el **order block bajista**. Si el precio rebota luego hasta esa zona, es el área donde ICT observa si los vendedores "defienden" — de nuevo: observar y confirmar, no asumir.

### Error común con los order blocks

Marcar **toda** vela en contra como order block. En un gráfico de 1 minuto hay cientos. El filtro no es el color de la vela; el filtro es lo que pasó **después** de ella: desplazamiento + rompimiento de estructura (+ FVG + sweep previo). Si no pasó, es solo una vela más.

---

## Lección 4 — Breaker Block: el order block que falló y cambió de bando

**Definición precisa:** Un Breaker Block es un **order block que falló**: antes de fallar, el precio **sí tomó liquidez** del otro lado (barrió un máximo/mínimo anterior), y después el precio **atravesó el block y rompió estructura en la dirección contraria**. La zona vieja se "voltea": lo que era apoyo pasa a ser resistencia, y viceversa.

### Formación del breaker alcista — paso a paso

1. Hay un máximo (swing high) con su última vela en contra: un candidato a order block **bajista** (los vendedores "deberían" defender ahí).
2. El precio baja y hace un mínimo **más bajo que un mínimo anterior**: **toma la liquidez de abajo** (barre la SSL). ← *Este paso es el que lo hace "breaker".*
3. Entonces el precio gira y sube con fuerza, **cerrando por encima del swing high** del paso 1. El order block bajista **falló**.
4. Esa zona fallada es ahora el **breaker alcista**: si el precio retrocede a ella, se espera que actúe como **apoyo** (el techo viejo actúa como piso).

### Formación del breaker bajista — espejo

1. Hay un mínimo con su candidato a order block **alcista**.
2. El precio sube e hace un máximo **más alto que un máximo anterior**: toma la liquidez de arriba (BSL).
3. El precio gira y cae con desplazamiento, **cerrando debajo del swing low**.
4. La zona fallada es el **breaker bajista**: en un rebote, se observa como **resistencia** (el piso viejo actúa como techo).

### ¿Por qué ICT le da peso al breaker?

Por la historia que cuenta la secuencia: liquidez tomada en un lado (la trampa se activó, los stops se llenaron) y **después** un rompimiento en serio en la otra dirección. Además, los que quedaron atrapados defendiendo el block viejo tienden a cerrar sus posiciones cuando el precio regresa a la zona, y ese flujo empuja en la nueva dirección. Como siempre: es la **lectura** de la metodología, no una foto de las órdenes reales de nadie.

### Cómo se marca

Se marca la vela (o serie) en contra del swing que falló — la misma zona del order block original — y se observa en el **retest**: el primer regreso del precio a la zona después del rompimiento.

### Ejemplo — Nasdaq

El NQ hace un swing high; su última vela hacia arriba parece zona de venta. El precio cae, barre el mínimo anterior de la sesión, y de momento sube con desplazamiento cerrando **encima** del swing high. Esa zona del swing high es ahora un **breaker alcista**. Cuando el precio retroceda a probarla, la pregunta es si actúa como piso.

---

## Lección 5 — Mitigation Block: el primo del breaker, sin el sweep

**Definición precisa:** Un Mitigation Block es **la misma foto del breaker — un order block que falló y cambió de bando — pero SIN que el precio haya tomado la liquidez del otro lado antes de fallar**. El movimiento que falló ni siquiera llegó al máximo/mínimo anterior: hizo un extremo **menos** extremo (un mínimo más alto, o un máximo más bajo) y entonces el precio rompió estructura en la dirección contraria.

### La única diferencia (memorízala así)

| | Breaker Block | Mitigation Block |
|---|---|---|
| El block original | Falla (el precio lo atraviesa y rompe estructura al revés) | Falla (igual) |
| **Antes de fallar, ¿tomó liquidez?** | **SÍ** — barrió el máximo/mínimo anterior | **NO** — se quedó corto: máximo más bajo / mínimo más alto |
| La zona en el retest | Actúa en la dirección nueva | Actúa en la dirección nueva |

### Formación del mitigation alcista — paso a paso

1. Hay un swing high con su candidato a order block bajista.
2. El precio baja, pero **se queda corto**: hace un mínimo **más alto** que el mínimo anterior (no barre la SSL).
3. El precio gira, sube con desplazamiento y **cierra encima del swing high**. El block bajista falló, sin sweep previo.
4. La zona fallada es el **mitigation alcista**: en un retroceso, se observa como apoyo.

El bajista es el espejo: intento de subida que hace un máximo **más bajo** (no toma la BSL), luego caída que cierra debajo del swing low → la zona vieja se observa como resistencia en el rebote.

### ¿Por qué se llama "mitigation"?

En el lenguaje ICT, *mitigar* es cuando el precio regresa a una zona a "cerrar el asunto" pendiente — en este caso, a negociar de vuelta por el block que falló cuando el precio lo visita desde el otro lado. No te enredes con el nombre: quédate con la foto y con la diferencia de la tabla.

### Nota honesta de fuentes

Breaker vs. mitigation es uno de los puntos donde más versiones circulan en internet. La distinción **sweep sí / sweep no** antes del fallo es la más aceptada y la que usan las guías ICT actuales que contrastamos. Si ves un curso que lo define distinto, no es que uno "mienta": es que ICT no publicó un libro de reglas escrito, y la comunidad reconstruyó los detalles de sus videos. **Escoge una definición, escríbela, y úsala siempre igual.**

### Ejemplo — Oro

El oro intenta bajar: hace un mínimo en 2,392.00, pero el mínimo anterior era 2,389.00 — **no lo barrió**. Desde ahí sube con fuerza y cierra encima del swing high previo. La última vela hacia arriba de ese swing high, que era candidata a zona de venta, es ahora un **mitigation alcista**. Si el precio retrocede a ella, se observa como apoyo — con menos "historia de trampa" que un breaker, porque nunca hubo sweep.

---

## Lección 6 — Rejection Block: la zona es la mecha, no el cuerpo

**Definición precisa:** Un Rejection Block es una zona formada **solo por la mecha** de la vela (o velas) que hizo un swing high o swing low, típicamente después de barrer un nivel: va **desde el borde del cuerpo de la vela hasta la punta de la mecha**.

### Cómo se forma

1. El precio corre a un nivel obvio (un máximo/mínimo anterior, equal highs/lows, máximo del día) y lo **barre**.
2. No aguanta del otro lado: **cierra de vuelta dentro** del rango, dejando una **mecha larga**.
3. Esa mecha es el rechazo: el precio *fue* ahí, negoció ahí, y fue **empujado de vuelta**. La zona entre el cuerpo y la punta de la mecha marca "los precios que el mercado se negó a aceptar".

### Cómo se dibuja

- **Rejection block bajista** (en un swing high): desde el **borde superior del cuerpo** (el mayor entre apertura y cierre) hasta la **punta de la mecha superior**. En un regreso del precio, se observa como **resistencia**.
- **Rejection block alcista** (en un swing low): desde el **borde inferior del cuerpo** hasta la **punta de la mecha inferior**. En un regreso, se observa como **apoyo**.
- Su **50%** también se usa como nivel de referencia, igual que en los otros blocks.
- Si una vela **cierra con el cuerpo más allá de la punta de la mecha**, el rejection block queda **invalidado**.

### Diferencia clave con el order block

| | Order Block | Rejection Block |
|---|---|---|
| Se construye con | La **vela en contra completa** antes del desplazamiento (cuerpo, según tu convención) | Solo la **mecha** en el extremo del swing |
| Nace de | El **origen** de un movimiento fuerte | Un **rechazo**: un sweep que cerró de vuelta adentro |
| Pregunta que responde | "¿Desde dónde arrancó el movimiento?" | "¿Qué precios fue incapaz de sostener el precio?" |

### Ejemplo — Nasdaq

En la apertura, el NQ pincha 45 puntos encima del máximo del día anterior, pero la vela de 5 minutos cierra casi donde abrió, dejando una mecha superior larga. El rejection block bajista es la franja entre el borde superior del cuerpo de esa vela y la punta de la mecha. Si el precio vuelve a subir a esa franja más tarde, es la zona donde ICT observa si aparece rechazo otra vez.

### Ejemplo — Oro

El oro barre los equal lows de Londres con una mecha larga hacia abajo y cierra de vuelta encima. La franja entre el borde inferior del cuerpo y la punta de esa mecha es el rejection block alcista: en un retroceso posterior, candidata a apoyo.

### Cómo encaja todo (el mapa del volumen)

Piensa en capas, no en piezas sueltas:

1. **Volumen 5:** ¿qué piscina de liquidez está cerca y cuál ya fue tomada?
2. **Este volumen:** cuando el precio se mueve con desplazamiento, ¿qué dejó atrás? ¿Un **FVG**? ¿Un **order block** en el origen?
3. Si ese order block luego **falla**, ¿hubo sweep antes del fallo? Sí → **breaker**. No → **mitigation**.
4. Si el movimiento nació de un **sweep con mecha larga** en un extremo, marca también el **rejection block** de esa mecha.

Las zonas ganan peso cuando **se apilan**: por ejemplo, un order block que además contiene un FVG y está en el lado correcto del rango según la temporalidad mayor es una zona más seria que cualquiera de las piezas sola. Y aun apiladas, **ninguna zona garantiza nada**: todas fallan a veces, y por eso tu riesgo se define antes, no después.

---

## Resumen del Volumen 6 (en 7 líneas)

1. **FVG:** patrón de 3 velas; las mechas de la 1 y la 3 no se tocan. Alcista: mínimo de la 3 sobre el máximo de la 1. Se marca de mecha a mecha; su mitad es el **CE**.
2. El precio **tiende** a volver a rellenar el FVG, total o parcialmente — tendencia, no ley. Cierre de cuerpo cruzándolo completo = invalidado.
3. **Order Block alcista:** última vela que cerró hacia abajo antes de un despegue con desplazamiento que **rompe estructura**. Bajista: espejo.
4. El **Mean Threshold** (50% del block) es su línea de control: cierres de cuerpo más allá de él debilitan o matan el block.
5. **Breaker Block:** order block que falló **después de tomar liquidez** del otro lado. La zona cambia de bando.
6. **Mitigation Block:** igual que el breaker, pero el movimiento que falló **nunca tomó** la liquidez (se quedó corto).
7. **Rejection Block:** la zona es la **mecha** del swing que barrió un nivel y cerró de vuelta adentro: del borde del cuerpo a la punta de la mecha.

---

## ✍️ TU ESPACIO DE ESTUDIO

**1. Explica el FVG con tus palabras, como si fuera pa' un pana por WhatsApp. Incluye cómo se forma y qué es el CE.**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**2. ¿Cuál es el error de pensar "hay un FVG abajo, eso se tiene que llenar, compro cuando llegue" sin mirar contexto? Escríbelo con un ejemplo del NQ o del oro.**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**3. Escribe el checklist de validación de un order block con tus palabras. ¿Cuál de los puntos es el que más se te olvida verificar?**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**4. Breaker vs. mitigation: escribe la diferencia en UNA sola oración.**

__________________________________________________________________________

__________________________________________________________________________

**5. ¿Por qué un rejection block se dibuja solo con la mecha y no con la vela completa? Explícalo con la idea de "precios que el mercado no aceptó".**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**6. Tarea práctica: en un repaso de gráfico (sin operar), marca 1 FVG, 1 order block válido y 1 rejection block. Anota fecha, instrumento, nivel y qué validación cumplía cada uno.**

- FVG: ____________________________________________________________________
- Order Block: ____________________________________________________________
- Rejection Block: ________________________________________________________

**7. Escribe tu regla personal: ¿qué tiene que pasar pa' que una de estas zonas te interese de verdad (apilamiento, temporalidad mayor, sweep previo)?**

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

---

## 🧪 PON A PRUEBA TU CONOCIMIENTO

**1. (Selección múltiple)** Un Fair Value Gap alcista existe cuando:
- a) El cuerpo de la vela 2 es verde
- b) El mínimo de la vela 3 queda por encima del máximo de la vela 1, sin que las mechas se toquen
- c) Hay tres velas verdes seguidas
- d) El precio abre con un gap el lunes

**2. (Selección múltiple)** El Consequent Encroachment (CE) es:
- a) El borde superior del FVG
- b) El 50% (la mitad) del FVG
- c) La vela de desplazamiento
- d) Otro nombre del order block

**3. (Respuesta corta)** Si las mechas de la vela 1 y la vela 3 se solapan aunque sea un poco, ¿hay FVG? ¿Por qué?

__________________________________________________________________________

**4. (Selección múltiple)** Un order block alcista válido es:
- a) Cualquier vela roja en un gráfico
- b) La última vela verde antes de una subida
- c) La última vela que cerró hacia abajo antes de un desplazamiento alcista que rompe estructura
- d) La vela con más volumen del día

**5. (Respuesta corta)** ¿Qué es el Mean Threshold y qué te dice un cierre de cuerpo más allá de él cuando el precio regresa al block?

__________________________________________________________________________

__________________________________________________________________________

**6. (Selección múltiple)** La diferencia entre un breaker block y un mitigation block es:
- a) El breaker es de temporalidad mayor
- b) En el breaker, el precio tomó liquidez del otro lado antes de que el block fallara; en el mitigation, no la tomó (se quedó corto)
- c) El mitigation solo existe en el oro
- d) No hay diferencia, son sinónimos

**7. (Respuesta corta)** Describe paso a paso cómo se forma un breaker block bajista.

__________________________________________________________________________

__________________________________________________________________________

__________________________________________________________________________

**8. (Selección múltiple)** Un rejection block se dibuja:
- a) Con el rango completo de la vela de desplazamiento
- b) Solo con el cuerpo de la vela
- c) Desde el borde del cuerpo hasta la punta de la mecha, en el swing que rechazó un nivel
- d) Con el promedio de las últimas 20 velas

**9. (Selección múltiple)** Un FVG se considera invalidado como zona original cuando:
- a) Una mecha lo pincha
- b) Pasa una hora sin rellenarse
- c) Una vela cierra con el cuerpo más allá del borde lejano del gap, cruzándolo completo
- d) Se forma otro FVG cerca

**10. (Respuesta corta)** Nombra los filtros que separan un order block "que cuenta" de una simple vela en contra (mínimo tres).

__________________________________________________________________________

__________________________________________________________________________

---
---

## ⚠️ CLAVE DE RESPUESTAS — no mires hasta terminar

**1. b)** El FVG es un desequilibrio de 3 velas definido por las mechas: en el alcista, el mínimo de la vela 3 queda sobre el máximo de la vela 1 y las mechas no se tocan. El color o que sean tres velas seguidas en una dirección no define nada, y no es un gap de apertura.

**2. b)** El CE es la mitad (50%) del gap. Es el nivel de referencia dentro del FVG: muchas reacciones ocurren cerca de él y muchos traders dan el gap por "trabajado" cuando el precio llega ahí.

**3.** No. Si las mechas de la vela 1 y la vela 3 se solapan, ese rango sí fue negociado por ambas velas: no quedó hueco sin negociar, así que por definición no hay Fair Value Gap. El FVG se marca de mecha a mecha.

**4. c)** El order block alcista es la última vela de cierre hacia abajo antes del despegue. Lo que lo valida no es la vela sola: es el desplazamiento posterior que rompe estructura. Sin rompimiento, es solo una vela roja más.

**5.** El Mean Threshold es el 50% del order block, su línea de control. Si cuando el precio regresa, una vela cierra con el cuerpo más allá del MT, el block está debilitado (los blocks de calidad aguantan sin cerrar pasando la mitad); si lo atraviesa completo, el block falló y puede convertirse en breaker o mitigation block.

**6. b)** Los dos son order blocks que fallaron y cambiaron de bando. La única diferencia es el paso previo: en el breaker el precio **sí barrió** el máximo/mínimo anterior (tomó la liquidez); en el mitigation **se quedó corto** (máximo más bajo o mínimo más alto) y nunca la tomó.

**7.** (1) Hay un swing low con un candidato a order block alcista (última vela de cierre hacia abajo). (2) El precio sube e hace un máximo más alto que un máximo anterior: toma la buy-side liquidity. (3) El precio gira y cae con desplazamiento, cerrando **debajo** del swing low — el block alcista falló. (4) Esa zona fallada es el breaker bajista: en un rebote se observa como resistencia.

**8. c)** El rejection block es solo la mecha: del borde del cuerpo (el lado hacia la mecha) hasta la punta de la mecha, en el swing high o low que barrió un nivel y cerró de vuelta dentro. Representa los precios que el mercado negoció pero no aceptó.

**9. c)** El pinchazo de una mecha no invalida el FVG. Lo invalida que el precio lo cruce completo y **cierre con el cuerpo** del otro lado del borde lejano: el hueco dejó de funcionar como apoyo/resistencia en su rol original.

**10.** Cualquiera de estos (mínimo tres): (1) desplazamiento fuerte al salir del block; (2) rompimiento de estructura (cierre más allá de un swing anterior); (3) un FVG dejado por el movimiento; (4) un sweep de liquidez previo a su formación; (5) que esté fresco, sin mitigar; (6) que esté alineado con la temporalidad mayor. Sin desplazamiento y rompimiento, no hay order block: hay solo una vela en contra.

---

*Fin del Volumen 6 — Grado 6.*

*Fuentes consultadas pa' contrastar definiciones: ICT Trading Concepts (ictradingconcepts.com), OrderBlock.net, The Forex Online School (guía FVG), Chartegy Encyclopedia, TradingDocs (PD Arrays), FundedEnigma ICT Decoded (Order Blocks), Velotrade (Order Blocks), Equiti y QuantVPS (Rejection Block), LuxAlgo Library, UseKeel y XAUUSD Global (Breaker vs. Mitigation). Las definiciones siguen el uso más aceptado de la metodología ICT de Michael J. Huddleston; donde las fuentes difieren (marcar el OB por rango completo o por cuerpos; breaker vs. mitigation), se dice explícitamente y se recomienda escoger una convención y usarla siempre.*

════════════════════════════════════════
