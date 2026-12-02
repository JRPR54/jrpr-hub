import { clearDemoUserId, getDemoUserId, setDemoUserId } from "@/lib/data/session";
import {
  demoAddLesson,
  demoBadges,
  demoComment,
  demoCreateTrade,
  demoDeleteComment,
  demoDeletePost,
  demoDeleteTrade,
  demoFeed,
  demoPostsByUser,
  demoProfileByUsername,
  demoPublish,
  demoRanking,
  demoReact,
  demoReport,
  demoSessionUser,
  demoSignIn,
  demoSignUp,
  demoTrades,
  demoUpdateProfile,
  demoXpEvents,
  demoClassicExamples,
} from "@/lib/data/demo-store";
import {
  supabaseAddLesson,
  supabaseBadges,
  supabaseComment,
  supabaseCreateTrade,
  supabaseDeleteComment,
  supabaseDeletePost,
  supabaseDeleteTrade,
  supabaseFeed,
  supabaseProfileByUsername,
  supabasePublish,
  supabaseRanking,
  supabaseReact,
  supabaseReport,
  supabaseSession,
  supabaseSharedTradeIds,
  supabaseSignIn,
  supabaseSignOut,
  supabaseSignUp,
  supabaseTrades,
  supabaseUpdateProfile,
  supabaseXpEvents,
} from "@/lib/data/supabase-store";
import { legacyToInput, type LegacyJournalRow } from "@/lib/legacy";
import { addDays, prToday } from "@/lib/dates";
import { isDemoMode } from "@/lib/mode";
import type {
  ActionResult,
  CharacterId,
  EarnedBadge,
  FeedPost,
  Profile,
  RankRow,
  ReactionKind,
  ReportReason,
  SessionUser,
  JournalTrade,
  TradeInput,
  WeekWindow,
  XpEvent,
} from "@/lib/types";
import { validateCaption, validateComment, validateProfileEdit, validateReport, validateSignup, validateTrade } from "@/lib/validate";

export interface PublicProfile extends Profile {
  badges: EarnedBadge[];
  posts: FeedPost[];
}

export interface MyProgress {
  user: SessionUser;
  badges: EarnedBadge[];
  events: XpEvent[];
}

async function requireUser(): Promise<SessionUser | null> {
  return getSession();
}

export async function getSession(): Promise<SessionUser | null> {
  if (isDemoMode()) return demoSessionUser(await getDemoUserId());
  return supabaseSession();
}

export async function signUp(input: {
  email: string;
  password: string;
  username: string;
  displayName: string;
  characterId: string;
  bio: string;
}): Promise<ActionResult<{ pending?: boolean }>> {
  const parsed = validateSignup(input);
  if (!parsed.ok) return parsed;
  if (isDemoMode()) {
    const created = demoSignUp({ ...parsed.value, characterId: parsed.value.characterId as CharacterId });
    if (!created.ok) return created;
    await setDemoUserId(created.userId);
    return { ok: true };
  }
  const created = await supabaseSignUp({ ...parsed.value, characterId: parsed.value.characterId as CharacterId });
  if (!created.ok) return created;
  if (created.pending) {
    return {
      ok: true,
      data: { pending: true },
      message:
        "Revisa tu correo para confirmar la cuenta. Mientras pruebas, en Supabase puedes desactivar Confirm email.",
    };
  }
  return { ok: true };
}

export async function signIn(email: string, password: string): Promise<ActionResult> {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !password) return { ok: false, error: "Escribe tu correo y tu contraseña." };
  if (isDemoMode()) {
    const result = demoSignIn(normalized, password);
    if (!result.ok) return result;
    await setDemoUserId(result.userId);
    return { ok: true };
  }
  return supabaseSignIn(normalized, password);
}

export async function signOut(): Promise<void> {
  if (isDemoMode()) {
    await clearDemoUserId();
    return;
  }
  await supabaseSignOut();
}

export async function updateProfile(input: {
  displayName: string;
  bio: string;
  characterId: string;
}): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para editar el perfil." };
  const parsed = validateProfileEdit(input);
  if (!parsed.ok) return parsed;
  if (isDemoMode()) {
    return demoUpdateProfile(user.id, { ...parsed.value, characterId: parsed.value.characterId as CharacterId });
  }
  return supabaseUpdateProfile({ ...parsed.value, characterId: parsed.value.characterId as CharacterId });
}

async function sharedIds(userId: string): Promise<Set<string>> {
  if (isDemoMode()) {
    const ids = new Set<string>();
    for (const post of demoFeed(userId)) {
      if (post.userId === userId) ids.add(post.tradeId);
    }
    return ids;
  }
  return supabaseSharedTradeIds(userId);
}

export async function listMyJournal(): Promise<JournalTrade[]> {
  const user = await getSession();
  if (!user) return [];
  const trades = isDemoMode() ? demoTrades(user.id) : await supabaseTrades(user.id);
  const shared = await sharedIds(user.id);
  return trades.map((trade) => ({ ...trade, shared: shared.has(trade.id) }));
}

export async function createTrade(input: TradeInput): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para guardar un trade." };
  const parsed = validateTrade(input);
  if (!parsed.ok) return parsed;
  if (isDemoMode()) {
    const created = demoCreateTrade(user.id, parsed.value);
    if (!created.ok) return created;
    return { ok: true, message: "Trade guardado en tu journal." };
  }
  const created = await supabaseCreateTrade(parsed.value);
  if (!created.ok) return created;
  return { ok: true, message: "Trade guardado en tu journal." };
}

export async function deleteTrade(tradeId: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta." };
  if (isDemoMode()) return demoDeleteTrade(user.id, tradeId);
  return supabaseDeleteTrade(tradeId);
}

export async function addLesson(tradeId: string, lesson: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta." };
  const clean = lesson.trim();
  if (clean.length < 10 || clean.length > 1000) {
    return { ok: false, error: "La lección necesita entre 10 y 1000 caracteres." };
  }
  if (isDemoMode()) return demoAddLesson(user.id, tradeId, clean);
  return supabaseAddLesson(tradeId, clean);
}

export async function importLegacy(rows: LegacyJournalRow[]): Promise<ActionResult<{ imported: number; skipped: number }>> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para importar." };
  if (!Array.isArray(rows) || rows.length > 500) {
    return { ok: false, error: "El archivo local no tiene un formato que podamos importar." };
  }
  let imported = 0;
  let skipped = 0;
  for (const row of rows) {
    const input = legacyToInput(row);
    if (!input) {
      skipped += 1;
      continue;
    }
    const parsed = validateTrade(input);
    if (!parsed.ok) {
      skipped += 1;
      continue;
    }
    const created = isDemoMode()
      ? demoCreateTrade(user.id, parsed.value)
      : await supabaseCreateTrade(parsed.value);
    if (created.ok) imported += 1;
    else skipped += 1;
  }
  return {
    ok: true,
    data: { imported, skipped },
    message: `Importamos ${imported} trades. ${skipped} se omitieron porque ya estaban o no se pudieron leer.`,
  };
}

export async function loadClassicExamples(): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta." };
  if (isDemoMode()) {
    const result = demoClassicExamples(user.id);
    if (!result.ok) return result;
    return { ok: true, message: result.added ? `Se cargaron ${result.added} trades de ejemplo.` : "Los ejemplos ya estaban en tu journal." };
  }
  const today = prToday();
  const samples = [
    { ticker: "SPY", direction: "long" as const, entry: 500, exit: 506, quantity: 10, fees: 2, emotion: "Calma / Disciplinado", rating: "A" as const, tradedOn: addDays(today, -18), notes: "Ejemplo educativo: entrada siguiendo el plan previo.", lesson: "", isExample: true, legacyId: "ejemplo-1" },
    { ticker: "QQQ", direction: "long" as const, entry: 430, exit: 424.5, quantity: 15, fees: 2.5, emotion: "FOMO", rating: "C" as const, tradedOn: addDays(today, -17), notes: "Ejemplo educativo: entrada tarde.", lesson: "Ejemplo: no perseguir la vela.", isExample: true, legacyId: "ejemplo-2" },
    { ticker: "EURUSD", direction: "short" as const, entry: 1.095, exit: 1.089, quantity: 10000, fees: 4, emotion: "Calma / Disciplinado", rating: "A" as const, tradedOn: addDays(today, -16), notes: "Ejemplo educativo: riesgo acotado.", lesson: "", isExample: true, legacyId: "ejemplo-3" },
    { ticker: "AAPL", direction: "long" as const, entry: 192, exit: 189, quantity: 10, fees: 1.5, emotion: "Impaciencia", rating: "B" as const, tradedOn: addDays(today, -15), notes: "Ejemplo educativo: entrada antes del nivel.", lesson: "Ejemplo: esperar el nivel.", isExample: true, legacyId: "ejemplo-4" },
  ];
  let added = 0;
  for (const sample of samples) {
    const parsed = validateTrade(sample);
    if (!parsed.ok) continue;
    const created = await supabaseCreateTrade(parsed.value);
    if (created.ok) added += 1;
  }
  return { ok: true, message: added ? `Se cargaron ${added} trades de ejemplo.` : "Los ejemplos ya estaban en tu journal." };
}

export async function listFeed(): Promise<FeedPost[]> {
  const user = await getSession();
  if (isDemoMode()) return demoFeed(user?.id ?? null);
  return supabaseFeed(user?.id ?? null);
}

export async function publishTrade(tradeId: string, caption: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para publicar." };
  const parsed = validateCaption(caption);
  if (!parsed.ok) return parsed;
  if (isDemoMode()) return demoPublish(user.id, tradeId, parsed.value);
  return supabasePublish(tradeId, parsed.value);
}

export async function deletePost(postId: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta." };
  if (isDemoMode()) return demoDeletePost(user.id, postId);
  return supabaseDeletePost(postId);
}

export async function reportPost(postId: string, reason: string, note: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para reportar." };
  const parsed = validateReport({ reason, note });
  if (!parsed.ok) return parsed;
  if (isDemoMode()) return demoReport(user.id, postId, parsed.value.reason as ReportReason, parsed.value.note);
  return supabaseReport(postId, parsed.value.reason, parsed.value.note);
}

export async function reactToPost(postId: string, kind: ReactionKind): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para reaccionar." };
  if (!["fuego", "disciplina", "aprendizaje", "respeto"].includes(kind)) {
    return { ok: false, error: "Esa reacción no existe." };
  }
  if (isDemoMode()) return demoReact(user.id, postId, kind);
  return supabaseReact(postId, kind);
}

export async function addComment(postId: string, body: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta para comentar." };
  const parsed = validateComment(body);
  if (!parsed.ok) return parsed;
  if (isDemoMode()) return demoComment(user.id, postId, parsed.value);
  return supabaseComment(postId, parsed.value);
}

export async function deleteComment(commentId: string): Promise<ActionResult> {
  const user = await requireUser();
  if (!user) return { ok: false, error: "Entra a tu cuenta." };
  if (isDemoMode()) return demoDeleteComment(user.id, commentId);
  return supabaseDeleteComment(commentId);
}

export async function getRanking(): Promise<{ week: WeekWindow; rows: RankRow[] }> {
  if (isDemoMode()) return demoRanking();
  return supabaseRanking();
}

export async function getPublicProfile(username: string): Promise<PublicProfile | null> {
  const viewer = await getSession();
  if (isDemoMode()) {
    const profile = demoProfileByUsername(username);
    if (!profile) return null;
    return { ...profile, posts: demoPostsByUser(username, viewer?.id ?? null) };
  }
  const profile = await supabaseProfileByUsername(username);
  if (!profile) return null;
  const posts = (await supabaseFeed(viewer?.id ?? null)).filter((post) => post.userId === profile.id);
  return { ...profile, posts };
}

export async function getMyProgress(): Promise<MyProgress | null> {
  const user = await getSession();
  if (!user) return null;
  if (isDemoMode()) {
    return { user, badges: demoBadges(user.id), events: demoXpEvents(user.id).slice(0, 12) };
  }
  return { user, badges: await supabaseBadges(user.id), events: await supabaseXpEvents(user.id) };
}
