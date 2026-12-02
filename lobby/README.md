# JRPR Hub — Lobby caminable

Prototipo del lobby de JRPR: un mapa 2D para caminar, hecho con Phaser 3 y Vite. Entras con un enlace mágico o, si no hay Supabase, en modo demo. Una puerta lleva a la Trading Room. Otra dice Próximamente y sigue cerrada.

Todo el texto de la interfaz está en español. El aviso del pie es fijo: **Contenido educativo, no asesoría financiera.** No hay precios reales ni señales. Las pantallas de la sala dicen Ejemplo.

Este prototipo no se despliega y no se mezcla con el sitio estático de la raíz.

## Cómo correrlo en local

```bash
cd lobby
npm install
npm run dev
```

Abre http://127.0.0.1:5173

Sin variables de entorno el lobby arranca en **modo demo**: eliges un apodo (máximo 20 caracteres) y un avatar, y aparecen personas de ejemplo que caminan por la sala. El apodo se guarda en `localStorage` de este navegador. Hay que entrar antes de ver el mapa.

En la computadora se camina con clic, WASD o las flechas. En el teléfono se toca el piso. La puerta de arriba del lobby entra a Trading Room. La puerta de abajo de esa sala vuelve al lobby.

Para generar de nuevo el tileset y los mapas:

```bash
npm run assets
```

Para probar el build:

```bash
npm run build
npm run preview
```

## Cómo activar Supabase

1. Copia `.env.example` a `.env` dentro de `lobby/`.
2. Llena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con la URL del proyecto y la anon key pública. No pongas la service role en el cliente.
3. En el proyecto, activa Realtime.
4. En Authentication, deja prendido el proveedor de correo y agrega la URL local (y la de producción, cuando exista) a las URLs de redirección.
5. Reinicia `npm run dev`.

Con eso, la pantalla de entrada ofrece un enlace mágico (`supabase.auth.signInWithOtp`). Al abrirlo en el mismo dispositivo, eliges apodo y avatar y entras al lobby.

La presencia (quién está y si está en línea) y el broadcast (la posición) usan los canales `jrpr-lobby` y `jrpr-trading`. Cada sala tiene el suyo. Si el canal falla, el lobby sigue en modo demo para no quedarse en blanco.

Si las variables están vacías, no se llama a la red.

## Netlify

`lobby/netlify.toml` queda listo para más adelante: `npm run build` y publica `dist`. No despliega este prototipo. El `netlify.toml` de la raíz del sitio no se toca. Si algún día publicas solo esta carpeta, el base directory de Netlify sería `lobby`.

## Estructura

```
lobby/
  index.html              Pantalla de entrada, HUD y pie
  netlify.toml            Build para más adelante
  .env.example            VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
  package.json
  vite.config.js
  public/
    favicon.svg
    maps/
      lobby.tmj           Mapa Tiled del lobby
      trading.tmj         Mapa Tiled de la Trading Room
    tiles/
      jrpr-tiles.png      Tileset propio (colores planos, sin assets ajenos)
      jrpr-tileset.json
  scripts/
    generate-assets.mjs   Regenera el tileset y los mapas
  src/
    main.js               Entrada, enlace mágico y modo demo
    style.css
    config.js             Entorno de Supabase
    profile.js            Apodo y avatar en localStorage
    ui/hud.js             Barra, lista de quién está y avisos
    net/realtime.js       Presencia, broadcast o personas simuladas
    game/
      createGame.js       Phaser, carga de mapas
      room.js             Lobby y Trading Room
      player.js           Clic, WASD y cámara
      path.js             A* con easystarjs sobre la capa colision
      avatar.js           Ficha circular con emoji y nombre
      remotes.js          Interpolación de las otras personas
```

## Qué no incluye

No hay MarketWatch, noticias, rankings, torneos, journal, feed ni pagos. La puerta cerrada solo dice Próximamente.
