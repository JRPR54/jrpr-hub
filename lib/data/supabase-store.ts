import { weekWindow } from "@/lib/dates";
import { isCharacterId } from "@/lib/characters";
import { levelFromXp, scoreWeek, sortRankRows } from "@/lib/game";
import { createSupabaseServer } from "@/lib/supabase/server";
import type {
  CharacterId,
  Direction,
  EarnedBadge,
  FeedComment,
  FeedPost,
  Profile,
  PublicAuthor,
  RankRow,
  Rating,
  ReactionKind,
  ReportReason,
  ResultKind,
  SessionUser,
  Trade,
  TradeInput,
  XpEvent,
} from "@/lib/types";
type DbError = { message?: string } | null;

function human(error: DbError, fallback: string): string {
  const text = error?.message ?? "";
  if (/already registered|already exists/i.test(text)) return "Ya hay una cuenta con ese correo.";
  if (/invalid login|invalid credentials/i.test(text)) {
    return "Ese correo o esa contraseña no coinciden.";
  }
  if (text && /[áéíóúñ]/i.test(text) && text.length < 220) return text;
  return fallback;
}

interface ProfileRow {
  id: string;
  username: string;
  display_name: string;
  character_id: string;
  bio: string;
  xp: number;
  streak_days: number;
  last_journal_date: string | null;
  is_example: boolean;
  created_at: string;
}

interface TradeRow {
  id: string;
  user_id: string;
  ticker: string;
  direction: Direction;
  entry: number;
  exit_price: number;
  quantity: number;
  fees: number;
  pnl: number;
  return_pct: number;
  emotion: string;
  rating: Rating;
  notes: string;
  lesson: string;
  traded_on: string;
  is_example: boolean;
  legacy_id: string | null;
  created_at: string;
}

function asCharacter(value: string): CharacterId {
  return isCharacterId(value) ? value : "coqui";
}

function mapProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    characterId: asCharacter(row.character_id),
    bio: row.bio ?? "",
    xp: row.xp ?? 0,
    streakDays: row.streak_days ?? 0,
    lastJournalDate: row.last_journal_date,
    isExample: Boolean(row.is_example),
    createdAt: row.created_at,
  };
}

function mapTrade(row: TradeRow): Trade {
  return {
    id: row.id,
    userId: row.user_id,
    ticker: row.ticker,
    direction: row.direction,
    entry: Number(row.entry),
    exit: Number(row.exit_price),
    quantity: Number(row.quantity),
    fees: Number(row.fees),
    pnl: Number(row.pnl),
    returnPct: Number(row.return_pct),
    emotion: row.emotion,
    rating: row.rating,
    notes: row.notes ?? "",
    lesson: row.lesson ?? "",
    tradedOn: row.traded_on,
    isExample: Boolean(row.is_example),
    legacyId: row.legacy_id,
    createdAt: row.created_at,
  };
}

function mapAuthor(row: ProfileRow): PublicAuthor {
  const profile = mapProfile(row);
  return {
    id: profile.id,
    username: profile.username,
    displayName: profile.displayName,
    characterId: profile.characterId,
    xp: profile.xp,
    streakDays: profile.streakDays,
    isExample: profile.isExample,
  };
}

async function client() {
  return createSupabaseServer();
}

export async function supabaseSignUp(input: {
  email: string;
  password: string;
  username: string;
  displayName: string;
  characterId: CharacterId;
  bio: string;
}): Promise<{ ok: true; pending: boolean } | { ok: false; error: string }> {
  const supabase = await client();
  const { data: taken } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", input.username)
    .maybeSingle();
  if (taken) return { ok: false, error: "Ese usuario ya existe. Prueba con otro." };

  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        username: input.username,
        display_name: input.displayName,
        character_id: input.characterId,
        bio: input.bio,
      },
    },
  });
  if (error) return { ok: false, error: human(error, "No se pudo crear la cuenta.") };
  return { ok: true, pending: !data.session };
}

export async function supabaseSignIn(
  email: string,
  password: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = await client();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: human(error, "Ese correo o esa contraseña no coinciden.") };
  return { ok: true };
}

export async function supabaseSignOut(): Promise<void> {
  const supabase = await client();
  await supabase.auth.signOut();
}

export async function supabaseSession(): Promise<SessionUser | null> {
  const supabase = await client();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: row } = await supabase.from("profiles").select("*").eq("id", data.user.id).maybeSingle();
  if (!row) return null;
  return { ...mapProfile(row as ProfileRow), email: data.user.email ?? "" };
}

export async function supabaseUpdateProfile(
  input: { displayName: string; bio: string; characterId: CharacterId },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = await client();
  const { error } = await supabase.rpc("update_profile", {
    p_display_name: input.displayName,
    p_bio: input.bio,
    p_character_id: input.characterId,
  });
  if (error) return { ok: false, error: human(error, "No se pudo guardar el perfil.") };
  return { ok: true };
}

export async function supabaseTrades(userId: string): Promise<Trade[]> {
  const supabase = await client();
  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("user_id", userId)
    .order("traded_on", { ascending: false })
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return (data as TradeRow[]).map(mapTrade);
}

export async function supabaseCreateTrade(
  input: TradeInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = await client();
  const { error } = await supabase.rpc("log_trade", {
    p_ticker: input.ticker,
    p_direction: input.direction,
    p_entry: input.entry,
    p_exit: input.exit,
    p_quantity: input.quantity,
    p_fees: input.fees,
    p_emotion: input.emotion,
    p_rating: input.rating,
    p_notes: input.notes,
    p_lesson: input.lesson,
    p_traded_on: input.tradedOn,
    p_is_example: Boolean(input.isExample),
    p_legacy_id: input.legacyId,
  });
  if (error) {
    if (/duplicate|legacy|ya estaba/i.test(error.message)) {
      return { ok: false, error: "Ese trade ya estaba en tu journal." };
    }
    return { ok: false, error: human(error, "No se pudo guardar el trade.") };
  }
  return { ok: true };
}

export async function supabaseDeleteTrade(tradeId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = await client();
  const { error } = await supabase.rpc("delete_trade", { p_id: tradeId });
  if (error) return { ok: false, error: human(error, "No se pudo eliminar el trade.") };
  return { ok: true };
}

export async function supabaseAddLesson(
  tradeId: string,
  lesson: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = await client();
  const { error } = await supabase.rpc("add_lesson", { p_trade_id: tradeId, p_lesson: lesson });
  if (error) return { ok: false, error: human(error, "No se pudo guardar la lección.") };
  return { ok: true };
}

export async function supabaseBadges(userId: string): Promise<EarnedBadge[]> {
  const supabase = await client();
  const { data } = await supabase
    .from("user_badges")
    .select("badge_id, earned_at")
    .eq("user_id", userId);
  return (data ?? []).map((row) => ({ id: row.badge_id as string, earnedAt: row.earned_at as string }));
}

export async function supabaseXpEvents(userId: string): Promise<XpEvent[]> {
  const supabase = await client();
  const { data } = await supabase
    .from("xp_events")
    .select("id, user_id, kind, source_key, xp, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(12);
  return (data ?? []).map((row) => ({
    id: row.id as string,
    userId: row.user_id as string,
    kind: row.kind as string,
    sourceKey: row.source_key as string,
    xp: row.xp as number,
    createdAt: row.created_at as string,
  }));
}

export async function supabaseProfileByUsername(
  username: string,
): Promise<(Profile & { badges: EarnedBadge[] }) | null> {
  const supabase = await client();
  const { data } = await supabase.from("profiles").select("*").eq("username", username).maybeSingle();
  if (!data) return null;
  const profile = mapProfile(data as ProfileRow);
  const badges = await supabaseBadges(profile.id);
  return { ...profile, badges };
}

interface PostRow {
  id: string;
  user_id: string;
  trade_id: string;
  caption: string;
  ticker: string;
  direction: Direction;
  result: ResultKind;
  emotion: string;
  rating: Rating;
  is_example: boolean;
  created_at: string;
}

export async function supabaseFeed(viewerId: string | null): Promise<FeedPost[]> {
  const supabase = await client();
  const { data: posts } = await supabase
    .from("posts")
    .select("id, user_id, trade_id, caption, ticker, direction, result, emotion, rating, is_example, created_at")
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(40);
  const list = (posts ?? []) as PostRow[];
  if (!list.length) return [];

  const userIds = [...new Set(list.map((post) => post.user_id))];
  const postIds = list.map((post) => post.id);
  const [{ data: profiles }, { data: comments }, { data: reactions }, { data: reports }] = await Promise.all([
    supabase.from("profiles").select("*").in("id", userIds),
    supabase
      .from("comments")
      .select("id, post_id, user_id, body, created_at")
      .in("post_id", postIds)
      .is("deleted_at", null)
      .order("created_at", { ascending: true }),
    supabase.from("reactions").select("post_id, user_id, kind").in("post_id", postIds),
    viewerId
      ? supabase.from("reports").select("post_id").eq("user_id", viewerId).in("post_id", postIds)
      : Promise.resolve({ data: [] as { post_id: string }[] }),
  ]);

  const commentAuthors = [...new Set((comments ?? []).map((comment) => comment.user_id as string))];
  const missing = commentAuthors.filter((id) => !userIds.includes(id));
  let extraProfiles: ProfileRow[] = [];
  if (missing.length) {
    const { data } = await supabase.from("profiles").select("*").in("id", missing);
    extraProfiles = (data ?? []) as ProfileRow[];
  }
  const people = new Map<string, ProfileRow>();
  for (const row of [...((profiles ?? []) as ProfileRow[]), ...extraProfiles]) people.set(row.id, row);
  const reported = new Set((reports ?? []).map((row) => row.post_id as string));

  return list.map((post) => {
    const authorRow = people.get(post.user_id);
    const counts: FeedPost["reactions"] = { fuego: 0, disciplina: 0, aprendizaje: 0, respeto: 0 };
    let myReaction: ReactionKind | null = null;
    for (const reaction of reactions ?? []) {
      if (reaction.post_id !== post.id) continue;
      const kind = reaction.kind as ReactionKind;
      if (counts[kind] !== undefined) counts[kind] += 1;
      if (viewerId && reaction.user_id === viewerId) myReaction = kind;
    }
    const postComments: FeedComment[] = (comments ?? [])
      .filter((comment) => comment.post_id === post.id)
      .map((comment) => {
        const author = people.get(comment.user_id as string);
        return {
          id: comment.id as string,
          postId: post.id,
          userId: comment.user_id as string,
          body: comment.body as string,
          createdAt: comment.created_at as string,
          author: author
            ? mapAuthor(author)
            : {
                id: comment.user_id as string,
                username: "cuenta",
                displayName: "Cuenta",
                characterId: "lucero" as const,
                xp: 0,
                streakDays: 0,
                isExample: false,
              },
        };
      });
    return {
      id: post.id,
      userId: post.user_id,
      tradeId: post.trade_id,
      caption: post.caption,
      ticker: post.ticker,
      direction: post.direction,
      result: post.result,
      emotion: post.emotion,
      rating: post.rating,
      isExample: post.is_example,
      createdAt: post.created_at,
      author: authorRow
        ? mapAuthor(authorRow)
        : {
            id: post.user_id,
            username: "cuenta",
            displayName: "Cuenta",
            characterId: "coqui",
            xp: 0,
            streakDays: 0,
            isExample: false,
          },
      reactions: counts,
      myReaction,
      comments: postComments,
      reportedByMe: reported.has(post.id),
    };
  });
}

async function call(name: string, args: Record<string, unknown>, fallback: string) {
  const supabase = await client();
  const { error } = await supabase.rpc(name, args);
  if (error) return { ok: false as const, error: human(error, fallback) };
  return { ok: true as const };
}

export function supabasePublish(tradeId: string, caption: string) {
  return call("publish_trade", { p_trade_id: tradeId, p_caption: caption }, "No se pudo publicar.");
}

export function supabaseDeletePost(postId: string) {
  return call("delete_post", { p_id: postId }, "No se pudo borrar la publicación.");
}

export function supabaseReport(postId: string, reason: ReportReason, note: string) {
  return call("report_post", { p_post_id: postId, p_reason: reason, p_note: note }, "No se pudo enviar el reporte.");
}

export function supabaseReact(postId: string, kind: ReactionKind) {
  return call("set_reaction", { p_post_id: postId, p_kind: kind }, "No se pudo registrar la reacción.");
}

export function supabaseComment(postId: string, body: string) {
  return call("add_comment", { p_post_id: postId, p_body: body }, "No se pudo publicar el comentario.");
}

export function supabaseDeleteComment(commentId: string) {
  return call("delete_comment", { p_id: commentId }, "No se pudo borrar el comentario.");
}

interface RankSqlRow {
  user_id: string;
  username: string;
  display_name: string;
  character_id: string;
  xp: number;
  streak_days: number;
  is_example: boolean;
  trades: number;
  wins: number;
  losses: number;
  flats: number;
  lessons: number;
  rating_ab: number;
}

export async function supabaseRanking(): Promise<{ week: ReturnType<typeof weekWindow>; rows: RankRow[] }> {
  const week = weekWindow();
  const supabase = await client();
  const { data, error } = await supabase.rpc("weekly_ranking", {
    p_start: week.start,
    p_end: week.end,
  });
  if (error || !data) return { week, rows: [] };
  const rows = (data as RankSqlRow[]).map((row) => {
    const scored = scoreWeek({
      streakDays: row.streak_days,
      trades: row.trades,
      wins: row.wins,
      ratingAb: row.rating_ab,
      lessons: row.lessons,
    });
    return {
      userId: row.user_id,
      username: row.username,
      displayName: row.display_name,
      characterId: asCharacter(row.character_id),
      xp: row.xp,
      level: levelFromXp(row.xp),
      streakDays: row.streak_days,
      trades: row.trades,
      wins: row.wins,
      losses: row.losses,
      flats: row.flats,
      winRate: scored.winRate,
      processRate: scored.processRate,
      lessons: row.lessons,
      score: scored.score,
      parts: scored.parts,
      isExample: row.is_example,
      winRateWeight: scored.winRateWeight,
    };
  });
  return { week, rows: sortRankRows(rows) };
}

export async function supabaseSharedTradeIds(userId: string): Promise<Set<string>> {
  const supabase = await client();
  const { data } = await supabase
    .from("posts")
    .select("trade_id")
    .eq("user_id", userId)
    .is("deleted_at", null);
  return new Set((data ?? []).map((row) => row.trade_id as string));
}
