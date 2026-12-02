# JRPR Hub — Lobby

Lobby caminable (Phaser 3, Vite, mapas de Tiled) y la base honesta de la fase 1: personaje en capas, plan antes de operar, journal con tres niveles de confianza, XP, escuela de los 10 volúmenes y la gráfica de TradingView.

Todo el texto de la interfaz está en español. El aviso del pie es fijo: **Contenido educativo, no asesoría financiera.** No hay señales ni premios por el tamaño del resultado.

Este prototipo no se despliega y no se mezcla con el sitio estático de la raíz. El `netlify.toml` de esta carpeta queda listo para más adelante. No se usa en esta fase.

## Cómo correrlo

```bash
cd lobby
npm install
npm run dev
```

Abre http://127.0.0.1:5173

Sin variables de entorno arranca en **modo demo**. Eliges un apodo (máximo 20 caracteres) y entras. El personaje, el plan, el journal, el XP y los quizzes se guardan en `localStorage` de este navegador. Hay que entrar antes de ver el mapa.

En la computadora se camina con clic, WASD o las flechas. En el teléfono se toca el piso. La puerta de arriba del lobby entra a Trading Room. La puerta de abajo de esa sala vuelve al lobby.

```bash
npm run check
npm run build
npm run preview
```

`npm run check` revisa los 10 quizzes, el CSV de TopstepX, el tope de XP y el cierre del plan. No abre el navegador.

## Qué hay en la fase 1

- **Personaje.** Color, sombrero, arriba, abajo, patrón e insignia comparten una rejilla de 4 direcciones por 4 cuadros. El gesto (saludar, chocar los cinco, GG, pensar, confeti) sale en una burbuja. El JSON del loadout se guarda en demo o en Supabase, y los demás lo ven por presencia. Mascota y estación dicen Próximamente.
- **Plan.** Instrumento, sesgo, entrada, stop, objetivo, riesgo en R y la razón. La hora no se mueve. Después del primer fill no se edita.
- **Journal.** Verde: placeholder, sin API de broker. Amarillo: CSV. TopstepX (pestaña Trades) se reconoce solo. Lucid Trading no tiene un CSV único confirmado: hay que mapear columnas. Blanco: manual, 2 XP, fuera de la marca. El registro solo se agrega. Una pérdida da el mismo XP que una ganancia. Tope diario de 120 XP.
- **Escuela.** Los 10 volúmenes están en `escuela/`. La lección que ve el cliente no incluye la clave. Hace falta 8 de 10 para abrir el siguiente grado y la insignia Estudiante Vol. X.
- **Gráfica.** Widget Advanced Chart de TradingView para `CME_MINI:NQ1!`, `CME_MINI:MNQ1!` y `COMEX:GC1!`, con el letrero **Datos con 10 min de retraso**. En diciembre 2026 el embed gratis responde que esos futuros solo están en TradingView.com. El panel lo dice y enlaza la gráfica de allá. No se usa otra fuente.

## Cómo activar Supabase

1. Copia `.env.example` a `.env` dentro de `lobby/`.
2. En el SQL editor del proyecto, corre `supabase/migrations/20261202120000_phase1_base_honesta.sql`.
3. Llena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. No pongas la service role en el cliente.
4. Activa Realtime. En Authentication, deja el proveedor de correo y agrega la URL local a las redirecciones.
5. Reinicia `npm run dev`.

Con eso, la entrada ofrece un enlace mágico. La presencia usa los canales `jrpr-lobby` y `jrpr-trading`, y manda el loadout. Si el canal falla, el lobby vuelve a personas de ejemplo.

Si las variables están vacías, no se llama a la red.

## Estructura

```
lobby/
  index.html
  .env.example
  escuela/                 Volúmenes completos, con su clave
  supabase/migrations/     Tablas y RLS de la fase 1
  public/ejemplos/         CSV de ejemplo de TopstepX, cifras falsas
  src/hub/                 Plan, journal, XP, escuela, paneles
  src/hub/school/lecciones La lección sin la clave
  src/hub/school/claves    La clave, solo se pide al enviar el quiz
  src/game/                Phaser, camino y personaje
```

## Qué no incluye

No hay conexión con un broker, ni mascota que siga al jugador, ni estación de trading, ni ranking público por dinero. La puerta cerrada del mapa sigue diciendo Próximamente.
