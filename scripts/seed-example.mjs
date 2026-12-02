/**
 * Crea las cuentas de ejemplo en Supabase.
 * No corre solo. Hace falta .env.local con la URL, la anon key no basta:
 * usa SUPABASE_SERVICE_ROLE_KEY, que no debe subirse al repositorio.
 *
 *   node --env-file=.env.local scripts/seed-example.mjs
 *
 * Contraseña pública de estas cuentas ficticias: Ejemplo123!
 * Correos @ejemplo.jrpr. No son personas reales.
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const password = "Ejemplo123!";

const people = [
  ["coqui@ejemplo.jrpr", "coqui", "Coquí Constante", "coqui", "Perfil de ejemplo. Una nota al día."],
  ["faro@ejemplo.jrpr", "faro", "Faro del Riesgo", "faro", "Perfil de ejemplo. Primero el tamaño."],
  ["garita@ejemplo.jrpr", "garita", "Garita Observa", "garita", "Perfil de ejemplo. Mira antes de anotar."],
  ["flamboyan@ejemplo.jrpr", "flamboyan", "Flamboyán con Plan", "flamboyan", "Perfil de ejemplo. Actividad no es disciplina."],
  ["yunque@ejemplo.jrpr", "yunque", "Yunque Nuevo", "yunque", "Perfil de ejemplo. Recién llegado."],
];

if (!url || !serviceKey) {
  console.error("Faltan NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en el entorno.");
  process.exit(1);
}

const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Puerto_Rico", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

function shift(days) {
  const [y, m, d] = today.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

const samples = {
  coqui: [
    ["SPY", "long", 500, 506, 4, 1, "Calma / Disciplinado", "A", shift(-2), "Ejemplo. Plan escrito y tamaño chico.", ""],
    ["QQQ", "long", 430, 424, 4, 1, "FOMO", "B", shift(-1), "Ejemplo. Entré tarde.", "Ejemplo: no perseguir la vela."],
    ["MSFT", "long", 420, 424, 3, 1, "Calma / Disciplinado", "A", today, "Ejemplo. Una idea y salida en el plan.", ""],
  ],
  faro: [
    ["IWM", "long", 210, 214, 3, 1, "Calma / Disciplinado", "A", shift(-1), "Ejemplo. Tamaño a la mitad.", ""],
    ["QQQ", "short", 440, 446, 2, 1, "Miedo", "A", today, "Ejemplo. Corté en el nivel.", "Ejemplo: no negociar con el stop."],
  ],
  garita: [
    ["AAPL", "long", 188, 185, 3, 1, "Impaciencia", "B", today, "Ejemplo. Me adelanté al nivel.", "Ejemplo: el nivel se espera."],
  ],
  flamboyan: [
    ["SPY", "short", 510, 514, 8, 1, "Revenge trading", "C", today, "Ejemplo. Quise recuperar el trade anterior.", "Ejemplo: actividad de más no es disciplina."],
  ],
};

async function findOrCreate(email, username, displayName, characterId, bio) {
  const created = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { username, display_name: displayName, character_id: characterId, bio },
  });
  if (!created.error && created.data.user) return created.data.user.id;
  const listed = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
  const existing = listed.data?.users?.find((user) => user.email === email);
  if (!existing) throw created.error ?? new Error(`No pude crear ${email}`);
  return existing.id;
}

for (const [email, username, displayName, characterId, bio] of people) {
  const userId = await findOrCreate(email, username, displayName, characterId, bio);
  const rows = samples[username] ?? [];
  for (const [ticker, direction, entry, exitPrice, quantity, fees, emotion, rating, tradedOn, notes, lesson] of rows) {
    const gross = direction === "short" ? (entry - exitPrice) * quantity : (exitPrice - entry) * quantity;
    const pnl = Math.round((gross - fees) * 100) / 100;
    const priceMove = direction === "short" ? (entry - exitPrice) / entry : (exitPrice - entry) / entry;
    const inserted = await admin.from("trades").insert({
      user_id: userId,
      ticker,
      direction,
      entry,
      exit_price: exitPrice,
      quantity,
      fees,
      pnl,
      return_pct: Math.round(priceMove * 10000) / 100,
      emotion,
      rating,
      notes,
      lesson,
      traded_on: tradedOn,
      is_example: true,
      legacy_id: `seed-${username}-${ticker}-${tradedOn}`,
    }).select("id").maybeSingle();
    if (inserted.error && !/duplicate|legacy|ya estaba/i.test(inserted.error.message)) {
      throw inserted.error;
    }
    if (inserted.data?.id) {
      const result = pnl > 0 ? "win" : pnl < 0 ? "loss" : "flat";
      const post = await admin.from("posts").insert({
        user_id: userId,
        trade_id: inserted.data.id,
        caption: `Me fui ${direction} en ${ticker}. Bitácora de ejemplo, no es una señal.`,
        ticker,
        direction,
        result,
        emotion,
        rating,
        is_example: true,
      });
      if (post.error && !/duplicate|already/i.test(post.error.message)) throw post.error;
    }
  }
  const rebuilt = await admin.rpc("rebuild_example_progress", { p_user_id: userId });
  if (rebuilt.error) throw rebuilt.error;
  console.log(`Ejemplo listo: ${email}`);
}

console.log("Listo. Entra con la contraseña de ejemplo. Estas cuentas no son personas reales.");
