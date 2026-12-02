# JRPR Hub

La casa de **JRPR**, comunidad educativa de trading y finanzas personales en español, creada por **Javibi** (`@jrpr_54`).

Esta versión deja de ser un sitio estático. Cada persona crea su cuenta y su personaje, lleva un journal privado, puede publicar el proceso en un feed y aparece en un ranking semanal de hábitos. Tiene XP, niveles, rachas e insignias. No es una prop firm, no es un reto de cuenta fondeada y no promete dinero.

> **Aviso:** Contenido educativo, no asesoría financiera. Cero señales de compra o venta, cero promesas de ganancia y cero llaves secretas en el código.

---

## Por qué este stack

**Next.js (App Router, TypeScript) + Supabase (Auth, Postgres con RLS y Storage).**

- Las cuentas las da Supabase Auth. El journal no puede leerse desde otra sesión: las políticas de Row Level Security lo impiden aunque alguien salte la interfaz.
- El XP, la racha y las insignias se escriben en funciones de Postgres. El navegador no puede regalarse puntos.
- El feed, los comentarios, los reportes y el ranking viven en las mismas tablas.
- Next.js reúne las cinco páginas de siempre y las nuevas en un solo proyecto, y más adelante puede publicarse en Netlify.
- Mientras no haya llaves, la app corre en **modo demostración** con perfiles ficticios marcados como Ejemplo. Así se puede revisar sin tocar el proyecto de Supabase.

No cambié de stack. Este es el que encaja con cuentas reales, privacidad del journal y un despliegue posterior.

---

## Arquitectura

```text
jrpr-hub/
├── app/                         # Páginas (App Router)
│   ├── page.tsx                 # Inicio
│   ├── semana/                  # Esta semana  (data/semana.json)
│   ├── journal/                 # Journal privado
│   ├── equipo/                  # Mi equipo (privado)
│   ├── comunidad/               # Feed
│   ├── ranking/                 # Ranking semanal
│   ├── noticias/                # Noticias (data/noticias.json)
│   ├── membresia/               # Membresía, próximamente
│   ├── perfil/                  # Nivel, racha, insignias
│   ├── u/[username]/            # Perfil público, sin dólares
│   ├── entrar/ y registro/
│   ├── layout.tsx               # Aviso legal en todas las páginas
│   └── globals.css + game.css   # Marca navy, dorado JR y rojo PR
├── components/                  # Pantallas interactivas
├── lib/
│   ├── game.ts                  # XP, niveles, insignias y fórmula del ranking
│   ├── pnl.ts                   # Misma fórmula de P&L del journal anterior
│   ├── data/                    # Modo demo o Supabase, misma interfaz
│   └── actions.ts               # Mutaciones (server actions)
├── data/                        # links.json, semana.json, noticias.json
├── supabase/migrations/         # Tablas, RLS, funciones y bucket de avatares
├── scripts/seed-example.mjs     # Cuentas de ejemplo, solo cuando haya llaves
├── .env.example                 # Plantilla. Nunca pongas llaves reales aquí
└── netlify.toml                 # Preparado para más adelante. No publica solo
```

El modo se decide así: si `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` tienen valor, la app habla con Supabase. Si están vacías, usa el modo demostración en la memoria del servidor.

En los dos modos la puntuación del ranking sale de `lib/game.ts`. La base solo devuelve conteos (trades, a favor, en contra, lecciones, ratings A/B). El dólar no entra en la fórmula. Hay un test que compara los XP de `lib/game.ts` con la migración SQL.

### Datos y privacidad

| Dato | Quién lo ve |
| --- | --- |
| Journal (precios, cantidad, P&L, notas) | Solo la cuenta dueña |
| Feed | Quien publicó: dirección, ticker, a favor o en contra, rating, emoción y texto. Sin monto |
| Ranking | Trades, a favor, en contra, racha, nivel y puntos. Sin monto |
| Reportes | Quien reportó, y tú desde el panel de Supabase |
| XP, racha, insignias | La función de la base. El cliente no los edita |

Personajes: Coquí, El Faro, La Garita, Flamboyán, El Yunque y Lucero. Son el avatar. El bucket `avatars` queda creado por si más adelante quieres foto; hoy no hace falta.

### XP

| Hábito | XP |
| --- | --- |
| Primer trade real anotado hoy | 15 |
| La racha sigue (ayer también anotaste) | 10 |
| Lección de al menos 10 caracteres en un trade en contra | 25 |
| Publicar ese trade en la comunidad | 8 |

Un trade marcado Ejemplo no da XP en una cuenta real. El nivel sube con una curva fija: el nivel 1 pide 40 XP y cada nivel siguiente pide 20 más.

### Ranking

Semana de lunes a domingo, hora de Puerto Rico. La página `/ranking` explica la fórmula con los mismos números del código:

- Racha, tope 14 días, × 4
- Porcentaje de trades con rating A o B × 30
- Win rate por cantidad de trades, no por dólares. No suma con menos de 3. De 3 a 4 suma a la mitad. Desde 5 suma completo
- Lecciones en trades en contra, tope 5, × 6
- Actividad, tope 8 trades, × 2

Por eso un día con muchos trades flojos puede quedar debajo de alguien con menos trades, mejor proceso y racha.

### Importar el journal viejo

La clave anterior era `jrpr_hub_journal_v1` en `localStorage`. Al entrar, si ese navegador todavía la tiene, el journal ofrece pasarla **una vez** a la cuenta. No borra la copia local. Los trades que venían marcados como ejemplo siguen marcados y no dan XP.

---

## Probarlo en tu computadora, sin llaves

```bash
cd jrpr-hub
npm install
npm run dev
```

Abre `http://localhost:3000`.

Arriba verás el aviso de modo demostración. En **Entrar** hay botones para las cuentas ficticias. La contraseña pública es `Ejemplo123!`.

| Correo | Personaje |
| --- | --- |
| coqui@ejemplo.jrpr | Coquí Constante |
| faro@ejemplo.jrpr | Faro del Riesgo |
| garita@ejemplo.jrpr | Garita Observa |
| flamboyan@ejemplo.jrpr | Flamboyán con Plan |
| yunque@ejemplo.jrpr | Yunque Nuevo, sin trades |

Esos perfiles se pierden al reiniciar el servidor. No los uses en público. Para crear la tuya, entra a **Crear personaje**.

Comandos útiles:

```bash
npm test        # P&L, niveles, ranking y que el SQL use los mismos XP
npm run lint
npm run typecheck
npm run build
```

---

## Qué tienes que hacer tú para salir en vivo

No desplegué nada y no toqué la configuración de Netlify ni de GitHub. El proyecto de Supabase es `wlulbfdtfdcktzylfdzo`. Yo no tengo las llaves y no deben pegarse en el código.

### 1. Llaves de Supabase

En el dashboard del proyecto: **Project Settings → API**.

1. Copia `.env.example` a `.env.local`.
2. `NEXT_PUBLIC_SUPABASE_URL` es la Project URL.
3. `NEXT_PUBLIC_SUPABASE_ANON_KEY` es la llave `anon` `public`.
4. `SUPABASE_SERVICE_ROLE_KEY` solo si vas a correr el script de ejemplos. Esa llave no va al navegador ni a un archivo público.

### 2. Correr la migración

En el **SQL Editor** del proyecto, pega y ejecuta:

`supabase/migrations/20261202120000_init.sql`

Crea perfiles, journal, feed, comentarios, reacciones, reportes, XP, insignias, las políticas RLS y el bucket `avatars`.

Si prefieres la CLI, con el proyecto enlazado:

```bash
npx supabase link --project-ref wlulbfdtfdcktzylfdzo
npx supabase db push
```

### 3. Auth, para que el registro no pida correo al principio

En **Authentication → Providers → Email**, mientras pruebas puedes desactivar **Confirm email**. Si lo dejas activo, la persona tiene que abrir el correo antes de entrar. La pantalla de registro lo dice.

### 4. Cuentas de ejemplo, opcional

```bash
node --env-file=.env.local scripts/seed-example.mjs
```

Crea las cinco cuentas `@ejemplo.jrpr` con la contraseña `Ejemplo123!`, unos trades ilustrativos y el feed mínimo. Puedes borrarlas desde el dashboard cuando ya no las quieras. El modo demostración local tiene la historia más completa.

### 5. Netlify, cuando quieras publicarlo

Todavía no está publicado. Cuando decidas:

1. En Netlify, importa este repositorio. Base directory vacío. El build command ya está en `netlify.toml` (`npm run build`) y usa el plugin de Next.js.
2. En **Site configuration → Environment variables** pon las mismas variables de `.env.local`, por lo menos la URL y la anon key. La service role no hace falta en el sitio público.
3. Recién ahí, publica. Sin esas variables el sitio caería en modo demostración, y ese modo no sirve para el público.

### 6. Para prender Mi equipo, todavía falta esto

El interruptor queda en `false`. No lo actives hasta tener:

- La llave de Anthropic de cada miembro, con límite de gasto. JRPR no usa una llave compartida.
- Supabase Vault habilitado y la migración `20261202140000_equipo.sql` corrida.
- Cuentas propias de Postiz, ElevenLabs, Azure y X, según el conector que cada quien elija.
- Una app de Meta aprobada, si van a publicar en Instagram o Facebook.
- Una app de TikTok auditada, si van a publicar ahí.
- Un servidor donde corran los agentes: esta app con `JRPR_TEAM_AGENTS_ENABLED=true`, `ANTHROPIC_MODEL`, `ANTHROPIC_MCP_BETA` y `SUPABASE_SERVICE_ROLE_KEY` solo en el servidor.
- ffmpeg-skill sigue en solo local / fase 2. No entra en ese servidor.

Aunque el interruptor se prenda, cada publicación pide un paso aparte: el miembro guarda el borrador y después lo aprueba. Sin esa aprobación el servidor no llama a Anthropic.

`data/semana.json`, `data/noticias.json` y `data/links.json` se leen en el build. Si los editas, hay que volver a publicar para que se vean. El Discord permanente sigue pendiente en `links.json` (`pendienteConfigurar: true`).

---

## Mi equipo

Página `/equipo`, con la cuenta iniciada. Cada miembro arma un equipo privado: guiones, voz IA, edición, publicación y automatización. El catálogo está en `data/conectores.json` (nombre, GitHub, riesgo, si es gratis y qué credencial pide).

| Rol | Conectores |
| --- | --- |
| Guiones | Claude + Fetch, con la llave de Anthropic de esa persona |
| Voz IA | ElevenLabs MCP alojado o Azure MCP. Voces es-PR: Karina y Víctor |
| Edición | ffmpeg-skill, marcado **solo local / fase 2** |
| Publicación | Postiz MCP (Instagram, YouTube, TikTok, X, Facebook) o el MCP oficial de X |
| Automatización | Zapier MCP o n8n |

Las tablas son `teams`, `team_members_roles`, `member_credentials` y `team_publish_requests` (el paso de aprobación). RLS de dueño: no se comparten. El token se escribe en Supabase Vault y la función solo devuelve `conectado` y los últimos 4 caracteres. Leer el secreto completo está reservado al `service_role`, para el servidor.

`POST /api/equipo/mensaje` armaría la llamada a la API de Messages de Anthropic con `mcp_servers`. Está apagada mientras `JRPR_TEAM_AGENTS_ENABLED` no sea `true`. Con el interruptor apagado no se descifra nada y no sale ninguna llamada. Aunque se prenda, el envío tiene que estar **aprobado** por el miembro en un paso aparte del borrador.

En el modo demostración la llave se cifra en la memoria del proceso (AES-256-GCM) y tampoco se muestra completa. Se borra al reiniciar.

## Páginas

1. **Inicio.** Qué es JRPR, los cuatro pilares, Discord y las redes de `@jrpr_54`.
2. **Esta semana.** Calendario desde `data/semana.json`, con filtro por plataforma.
3. **Journal.** Cuenta, P&L automático, emoción, rating A/B/C, peor fuga, CSV e importación del journal viejo.
4. **Noticias.** Alertas, Calendario, Mercado y JRPR, con fuente.
5. **Membresía.** Sigue en próximamente, sin precios ni pagos.
6. **Mi equipo.** Conectores privados, credenciales cifradas y aprobación antes de publicar.

Nuevas, en la misma navegación: **Comunidad**, **Ranking** y **Perfil**.

## Cómo editar la semana y las noticias

Sigue igual que antes.

`data/semana.json`: cambia `semana`, pon `esEjemplo` en `false` cuando sea real, y edita `eventos`. Un enlace interno viejo como `journal.html` ahora abre `/journal`.

`data/noticias.json`: categorías oficiales **Alertas**, **Calendario**, **Mercado** y **JRPR**. Cada tarjeta lleva `fuenteNombre` y `fuenteUrl`.

`data/links.json`: Discord, Instagram, YouTube y TikTok.

## Reglas editoriales

- Cero señales de compra o venta. El feed es una bitácora personal.
- Cero promesas de rentabilidad.
- Cero números presentados como reales. Lo de prueba va con la etiqueta **Ejemplo**.
- El aviso *Contenido educativo, no asesoría financiera* está en todas las páginas.
- Sin llaves, tokens ni contraseñas reales en el repositorio. La de ejemplo es pública a propósito y solo sirve para los perfiles ficticios.
