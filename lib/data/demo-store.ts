import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from "crypto";
import { addDays, inWeek, prToday, weekWindow } from "@/lib/dates";
import { EXAMPLE_PASSWORD, EXAMPLE_PEOPLE } from "@/lib/example-accounts";
import {
  badgeStatsFromTrades,
  earnedBadgeIds,
  levelFromXp,
  scoreWeek,
  sortRankRows,
  XP,
} from "@/lib/game";
import { computePnl, resultOf } from "@/lib/pnl";
import type {
  CharacterId,
  EarnedBadge,
  FeedPost,
  Profile,
  PublicAuthor,
  RankRow,
  ReactionKind,
  ReportReason,
  SessionUser,
  Trade,
  TradeInput,
  XpEvent,
} from "@/lib/types";
import { lessonCounts } from "@/lib/validate";

interface StoredUser {
  id: string;
  email: string;
  passwordSalt: string;
  passwordHash: string;
  profile: Profile;
  badges: EarnedBadge[];
}

interface StoredPost {
  id: string;
  userId: string;
  tradeId: string;
  caption: string;
  ticker: string;
  direction: Trade["direction"];
  result: FeedPost["result"];
  emotion: string;
  rating: Trade["rating"];
  isExample: boolean;
  createdAt: string;
  deletedAt: string | null;
}

interface StoredComment {
  id: string;
  postId: string;
  userId: string;
  body: string;
  createdAt: string;
  deletedAt: string | null;
}

interface DemoDb {
  users: StoredUser[];
  trades: Trade[];
  posts: StoredPost[];
  comments: StoredComment[];
  reactions: { postId: string; userId: string; kind: ReactionKind }[];
  reports: { postId: string; userId: string; reason: ReportReason; note: string; createdAt: string }[];
  xpEvents: XpEvent[];
}

const globalStore = globalThis as unknown as { __jrprDemo?: DemoDb };

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  const hash = scryptSync(password, salt, 32, { N: 2048, r: 8, p: 1 }).toString("hex");
  return { salt, hash };
}

function verifyPassword(password: string, salt: string, hash: string): boolean {
  const next = scryptSync(password, salt, 32, { N: 2048, r: 8, p: 1 });
  const prev = Buffer.from(hash, "hex");
  if (next.length !== prev.length) return false;
  return timingSafeEqual(next, prev);
}

function db(): DemoDb {
  if (!globalStore.__jrprDemo) {
    globalStore.__jrprDemo = seedWorld();
  }
  return globalStore.__jrprDemo;
}

function authorOf(user: StoredUser): PublicAuthor {
  return {
    id: user.id,
    username: user.profile.username,
    displayName: user.profile.displayName,
    characterId: user.profile.characterId,
    xp: user.profile.xp,
    streakDays: user.profile.streakDays,
    isExample: user.profile.isExample,
  };
}

function findUser(id: string): StoredUser | undefined {
  return db().users.find((user) => user.id === id);
}

function hasEvent(userId: string, kind: string, sourceKey: string): boolean {
  return db().xpEvents.some(
    (event) => event.userId === userId && event.kind === kind && event.sourceKey === sourceKey,
  );
}

function grant(
  user: StoredUser,
  kind: string,
  sourceKey: string,
  amount: number,
  at: string,
): number {
  if (amount <= 0 || hasEvent(user.id, kind, sourceKey)) return 0;
  db().xpEvents.push({
    id: randomUUID(),
    userId: user.id,
    kind,
    sourceKey,
    xp: amount,
    createdAt: at,
  });
  user.profile.xp += amount;
  return amount;
}

function syncBadges(user: StoredUser, at: string) {
  const store = db();
  const trades = store.trades.filter((trade) => trade.userId === user.id);
  const posts = store.posts.filter((post) => post.userId === user.id && !post.deletedAt).length;
  const stats = badgeStatsFromTrades(trades, user.profile.streakDays, posts, user.profile.isExample);
  for (const id of earnedBadgeIds(stats)) {
    if (!user.badges.some((badge) => badge.id === id)) {
      user.badges.push({ id, earnedAt: at });
    }
  }
}

function applyProgress(user: StoredUser, trade: Trade, today: string, ignoreExampleFlag: boolean) {
  if (trade.isExample && !ignoreExampleFlag) return;
  const at = trade.createdAt;
  if (trade.tradedOn === today) {
    grant(user, "journal_day", today, XP.journalDay, at);
    if (user.profile.lastJournalDate === today) {
      // Ya se contó la racha de hoy.
    } else if (user.profile.lastJournalDate === addDays(today, -1)) {
      user.profile.streakDays += 1;
      user.profile.lastJournalDate = today;
      grant(user, "streak_day", today, XP.streakDay, at);
    } else {
      user.profile.streakDays = 1;
      user.profile.lastJournalDate = today;
    }
  }
  if (lessonCounts(trade.lesson, trade.pnl)) {
    grant(user, "lesson_on_loss", trade.id, XP.lessonOnLoss, at);
  }
  syncBadges(user, at);
}

function makeTrade(
  userId: string,
  input: TradeInput & { pnl: number; returnPct: number },
  isExample: boolean,
): Trade {
  return {
    id: randomUUID(),
    userId,
    ticker: input.ticker,
    direction: input.direction,
    entry: input.entry,
    exit: input.exit,
    quantity: input.quantity,
    fees: input.fees,
    pnl: input.pnl,
    returnPct: input.returnPct,
    emotion: input.emotion,
    rating: input.rating,
    notes: input.notes,
    lesson: input.lesson,
    tradedOn: input.tradedOn,
    isExample,
    legacyId: input.legacyId ?? null,
    createdAt: new Date().toISOString(),
  };
}

function blankUser(input: {
  id?: string;
  email: string;
  password: string;
  username: string;
  displayName: string;
  characterId: CharacterId;
  bio: string;
  isExample: boolean;
}): StoredUser {
  const password = hashPassword(input.password);
  const now = new Date().toISOString();
  return {
    id: input.id ?? randomUUID(),
    email: input.email,
    passwordSalt: password.salt,
    passwordHash: password.hash,
    badges: [],
    profile: {
      id: input.id ?? "",
      username: input.username,
      displayName: input.displayName,
      characterId: input.characterId,
      bio: input.bio,
      xp: 0,
      streakDays: 0,
      lastJournalDate: null,
      isExample: input.isExample,
      createdAt: now,
    },
  };
}

export function demoSignUp(input: {
  email: string;
  password: string;
  username: string;
  displayName: string;
  characterId: CharacterId;
  bio: string;
}): { ok: true; userId: string } | { ok: false; error: string } {
  const store = db();
  if (store.users.some((user) => user.email === input.email)) {
    return { ok: false, error: "Ya hay una cuenta con ese correo." };
  }
  if (store.users.some((user) => user.profile.username === input.username)) {
    return { ok: false, error: "Ese usuario ya existe. Prueba con otro." };
  }
  const user = blankUser({ ...input, isExample: false });
  user.profile.id = user.id;
  store.users.push(user);
  return { ok: true, userId: user.id };
}

export function demoSignIn(
  email: string,
  password: string,
): { ok: true; userId: string } | { ok: false; error: string } {
  const user = db().users.find((item) => item.email === email);
  if (!user || !verifyPassword(password, user.passwordSalt, user.passwordHash)) {
    return { ok: false, error: "Ese correo o esa contraseña no coinciden." };
  }
  return { ok: true, userId: user.id };
}

export function demoSessionUser(userId: string | null): SessionUser | null {
  if (!userId) return null;
  const user = findUser(userId);
  if (!user) return null;
  return { ...user.profile, email: user.email };
}

export function demoUpdateProfile(
  userId: string,
  input: { displayName: string; bio: string; characterId: CharacterId },
): { ok: true } | { ok: false; error: string } {
  const user = findUser(userId);
  if (!user) return { ok: false, error: "Tu sesión venció. Entra de nuevo." };
  user.profile.displayName = input.displayName;
  user.profile.bio = input.bio;
  user.profile.characterId = input.characterId;
  return { ok: true };
}

export function demoTrades(userId: string): Trade[] {
  return db()
    .trades.filter((trade) => trade.userId === userId)
    .sort((a, b) => (a.tradedOn < b.tradedOn ? 1 : a.tradedOn > b.tradedOn ? -1 : b.createdAt.localeCompare(a.createdAt)));
}

export function demoCreateTrade(
  userId: string,
  input: TradeInput & { pnl: number; returnPct: number },
): { ok: true; trade: Trade } | { ok: false; error: string } {
  const user = findUser(userId);
  if (!user) return { ok: false, error: "Tu sesión venció. Entra de nuevo." };
  if (input.legacyId && db().trades.some((trade) => trade.userId === userId && trade.legacyId === input.legacyId)) {
    return { ok: false, error: "Ese trade ya estaba en tu journal." };
  }
  const trade = makeTrade(userId, input, Boolean(input.isExample));
  db().trades.push(trade);
  applyProgress(user, trade, prToday(), false);
  return { ok: true, trade };
}

export function demoDeleteTrade(userId: string, tradeId: string): { ok: true } | { ok: false; error: string } {
  const store = db();
  const trade = store.trades.find((item) => item.id === tradeId && item.userId === userId);
  if (!trade) return { ok: false, error: "No encontramos ese trade en tu journal." };
  store.trades = store.trades.filter((item) => item.id !== tradeId);
  for (const post of store.posts) {
    if (post.tradeId === tradeId && !post.deletedAt) post.deletedAt = new Date().toISOString();
  }
  return { ok: true };
}

export function demoAddLesson(
  userId: string,
  tradeId: string,
  lesson: string,
): { ok: true } | { ok: false; error: string } {
  const user = findUser(userId);
  const trade = db().trades.find((item) => item.id === tradeId && item.userId === userId);
  if (!user || !trade) return { ok: false, error: "No encontramos ese trade." };
  if (trade.pnl >= 0) {
    return { ok: false, error: "La lección con XP es para un trade que salió en contra." };
  }
  trade.lesson = lesson;
  if (lessonCounts(lesson, trade.pnl)) {
    grant(user, "lesson_on_loss", trade.id, XP.lessonOnLoss, new Date().toISOString());
    syncBadges(user, new Date().toISOString());
  }
  return { ok: true };
}

export function demoBadges(userId: string): EarnedBadge[] {
  return findUser(userId)?.badges ?? [];
}

export function demoXpEvents(userId: string): XpEvent[] {
  return db()
    .xpEvents.filter((event) => event.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function demoProfileByUsername(username: string): (Profile & { badges: EarnedBadge[] }) | null {
  const user = db().users.find((item) => item.profile.username === username);
  if (!user) return null;
  return { ...user.profile, badges: user.badges };
}

function toFeedPost(post: StoredPost, viewerId: string | null): FeedPost | null {
  if (post.deletedAt) return null;
  const user = findUser(post.userId);
  if (!user) return null;
  const store = db();
  const counts: FeedPost["reactions"] = { fuego: 0, disciplina: 0, aprendizaje: 0, respeto: 0 };
  let myReaction: ReactionKind | null = null;
  for (const reaction of store.reactions) {
    if (reaction.postId !== post.id) continue;
    counts[reaction.kind] += 1;
    if (viewerId && reaction.userId === viewerId) myReaction = reaction.kind;
  }
  const comments = store.comments
    .filter((comment) => comment.postId === post.id && !comment.deletedAt)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((comment) => {
      const author = findUser(comment.userId);
      return {
        id: comment.id,
        postId: comment.postId,
        userId: comment.userId,
        body: comment.body,
        createdAt: comment.createdAt,
        author: author
          ? authorOf(author)
          : {
              id: comment.userId,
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
    userId: post.userId,
    tradeId: post.tradeId,
    caption: post.caption,
    ticker: post.ticker,
    direction: post.direction,
    result: post.result,
    emotion: post.emotion,
    rating: post.rating,
    isExample: post.isExample,
    createdAt: post.createdAt,
    author: authorOf(user),
    reactions: counts,
    myReaction,
    comments,
    reportedByMe: viewerId
      ? store.reports.some((report) => report.postId === post.id && report.userId === viewerId)
      : false,
  };
}

export function demoFeed(viewerId: string | null): FeedPost[] {
  return db()
    .posts
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((post) => toFeedPost(post, viewerId))
    .filter((post): post is FeedPost => post !== null);
}

export function demoPostsByUser(username: string, viewerId: string | null): FeedPost[] {
  const user = db().users.find((item) => item.profile.username === username);
  if (!user) return [];
  return demoFeed(viewerId).filter((post) => post.userId === user.id);
}

export function demoPublish(
  userId: string,
  tradeId: string,
  caption: string,
): { ok: true } | { ok: false; error: string } {
  const user = findUser(userId);
  const trade = db().trades.find((item) => item.id === tradeId && item.userId === userId);
  if (!user || !trade) return { ok: false, error: "Ese trade no está en tu journal." };
  const existing = db().posts.find((post) => post.tradeId === tradeId && !post.deletedAt);
  if (existing) return { ok: false, error: "Ese trade ya está en la comunidad." };
  const now = new Date().toISOString();
  db().posts.push({
    id: randomUUID(),
    userId,
    tradeId,
    caption,
    ticker: trade.ticker,
    direction: trade.direction,
    result: resultOf(trade.pnl),
    emotion: trade.emotion,
    rating: trade.rating,
    isExample: trade.isExample || user.profile.isExample,
    createdAt: now,
    deletedAt: null,
  });
  if (!trade.isExample) {
    grant(user, "publish", trade.id, XP.publish, now);
    syncBadges(user, now);
  }
  return { ok: true };
}

export function demoDeletePost(userId: string, postId: string): { ok: true } | { ok: false; error: string } {
  const post = db().posts.find((item) => item.id === postId);
  if (!post || post.deletedAt) return { ok: false, error: "Esa publicación ya no está." };
  if (post.userId !== userId) return { ok: false, error: "Solo puedes borrar tus publicaciones." };
  post.deletedAt = new Date().toISOString();
  return { ok: true };
}

export function demoReport(
  userId: string,
  postId: string,
  reason: ReportReason,
  note: string,
): { ok: true } | { ok: false; error: string } {
  const post = db().posts.find((item) => item.id === postId && !item.deletedAt);
  if (!post) return { ok: false, error: "Esa publicación ya no está." };
  if (post.userId === userId) return { ok: false, error: "No puedes reportar tu propia publicación." };
  if (db().reports.some((report) => report.postId === postId && report.userId === userId)) {
    return { ok: false, error: "Ya enviaste un reporte de esta publicación." };
  }
  db().reports.push({ postId, userId, reason, note, createdAt: new Date().toISOString() });
  return { ok: true };
}

export function demoReact(
  userId: string,
  postId: string,
  kind: ReactionKind,
): { ok: true } | { ok: false; error: string } {
  const post = db().posts.find((item) => item.id === postId && !item.deletedAt);
  if (!post) return { ok: false, error: "Esa publicación ya no está." };
  const store = db();
  const current = store.reactions.find((reaction) => reaction.postId === postId && reaction.userId === userId);
  if (current?.kind === kind) {
    store.reactions = store.reactions.filter((reaction) => reaction !== current);
    return { ok: true };
  }
  if (current) current.kind = kind;
  else store.reactions.push({ postId, userId, kind });
  return { ok: true };
}

export function demoComment(
  userId: string,
  postId: string,
  body: string,
): { ok: true } | { ok: false; error: string } {
  const post = db().posts.find((item) => item.id === postId && !item.deletedAt);
  if (!post) return { ok: false, error: "Esa publicación ya no está." };
  db().comments.push({
    id: randomUUID(),
    postId,
    userId,
    body,
    createdAt: new Date().toISOString(),
    deletedAt: null,
  });
  return { ok: true };
}

export function demoDeleteComment(
  userId: string,
  commentId: string,
): { ok: true } | { ok: false; error: string } {
  const comment = db().comments.find((item) => item.id === commentId && !item.deletedAt);
  if (!comment) return { ok: false, error: "Ese comentario ya no está." };
  if (comment.userId !== userId) return { ok: false, error: "Solo puedes borrar tus comentarios." };
  comment.deletedAt = new Date().toISOString();
  return { ok: true };
}

export function demoRanking(): { week: ReturnType<typeof weekWindow>; rows: RankRow[] } {
  const week = weekWindow();
  const rows = db().users.flatMap((user) => {
    const trades = db().trades.filter((trade) => {
      if (trade.userId !== user.id) return false;
      if (!inWeek(trade.tradedOn, week.start, week.end)) return false;
      if (!user.profile.isExample && trade.isExample) return false;
      return true;
    });
    if (trades.length === 0) return [];
    const wins = trades.filter((trade) => trade.pnl > 0).length;
    const losses = trades.filter((trade) => trade.pnl < 0).length;
    const flats = trades.filter((trade) => trade.pnl === 0).length;
    const lessons = trades.filter((trade) => lessonCounts(trade.lesson, trade.pnl)).length;
    const ratingAb = trades.filter((trade) => trade.rating === "A" || trade.rating === "B").length;
    const scored = scoreWeek({
      streakDays: user.profile.streakDays,
      trades: trades.length,
      wins,
      ratingAb,
      lessons,
    });
    return [
      {
        userId: user.id,
        username: user.profile.username,
        displayName: user.profile.displayName,
        characterId: user.profile.characterId,
        xp: user.profile.xp,
        level: levelFromXp(user.profile.xp),
        streakDays: user.profile.streakDays,
        trades: trades.length,
        wins,
        losses,
        flats,
        winRate: scored.winRate,
        processRate: scored.processRate,
        lessons,
        score: scored.score,
        parts: scored.parts,
        isExample: user.profile.isExample,
        winRateWeight: scored.winRateWeight,
      },
    ];
  });
  return { week, rows: sortRankRows(rows) };
}

function classicExamples(): TradeInput[] {
  const today = prToday();
  return [
    {
      ticker: "SPY",
      direction: "long",
      entry: 500,
      exit: 506,
      quantity: 10,
      fees: 2,
      emotion: "Calma / Disciplinado",
      rating: "A",
      tradedOn: addDays(today, -18),
      notes: "Ejemplo educativo: entrada siguiendo el plan previo y respetando el tamaño.",
      lesson: "",
      isExample: true,
      legacyId: "ejemplo-1",
    },
    {
      ticker: "QQQ",
      direction: "long",
      entry: 430,
      exit: 424.5,
      quantity: 15,
      fees: 2.5,
      emotion: "FOMO",
      rating: "C",
      tradedOn: addDays(today, -17),
      notes: "Ejemplo educativo: entrada tarde, persiguiendo una vela grande.",
      lesson: "Ejemplo: no perseguir la vela. Esperar el nivel del plan.",
      isExample: true,
      legacyId: "ejemplo-2",
    },
    {
      ticker: "EURUSD",
      direction: "short",
      entry: 1.095,
      exit: 1.089,
      quantity: 10000,
      fees: 4,
      emotion: "Calma / Disciplinado",
      rating: "A",
      tradedOn: addDays(today, -16),
      notes: "Ejemplo educativo: riesgo acotado antes de abrir y salida en el objetivo.",
      lesson: "",
      isExample: true,
      legacyId: "ejemplo-3",
    },
    {
      ticker: "AAPL",
      direction: "long",
      entry: 192,
      exit: 189,
      quantity: 10,
      fees: 1.5,
      emotion: "Impaciencia",
      rating: "B",
      tradedOn: addDays(today, -15),
      notes: "Ejemplo educativo: idea razonable, pero la entrada fue antes del nivel.",
      lesson: "Ejemplo: esperar el nivel aunque la idea siga vigente.",
      isExample: true,
      legacyId: "ejemplo-4",
    },
  ];
}

export function demoClassicExamples(userId: string): { ok: true; added: number } | { ok: false; error: string } {
  let added = 0;
  for (const sample of classicExamples()) {
    const metrics = computePnl(sample.direction, sample.entry, sample.exit, sample.quantity, sample.fees);
    if (!metrics.valid) continue;
    const result = demoCreateTrade(userId, { ...sample, ...metrics, isExample: true });
    if (result.ok) added += 1;
  }
  return { ok: true, added };
}

function seedTrade(user: StoredUser, input: Omit<TradeInput, "isExample" | "tradedOn">, day: string) {
  const metrics = computePnl(input.direction, input.entry, input.exit, input.quantity, input.fees);
  if (!metrics.valid) throw new Error("Trade de ejemplo inválido");
  const trade = makeTrade(user.id, { ...input, ...metrics, tradedOn: day, isExample: true }, true);
  trade.createdAt = `${day}T15:00:00.000Z`;
  db().trades.push(trade);
  applyProgress(user, trade, day, true);
  return trade;
}

function seedPost(user: StoredUser, trade: Trade, caption: string) {
  const post: StoredPost = {
    id: randomUUID(),
    userId: user.id,
    tradeId: trade.id,
    caption,
    ticker: trade.ticker,
    direction: trade.direction,
    result: resultOf(trade.pnl),
    emotion: trade.emotion,
    rating: trade.rating,
    isExample: true,
    createdAt: trade.createdAt,
    deletedAt: null,
  };
  db().posts.push(post);
  grant(user, "publish", trade.id, XP.publish, trade.createdAt);
  syncBadges(user, trade.createdAt);
  return post;
}

function seedWorld(): DemoDb {
  const today = prToday();
  const empty: DemoDb = {
    users: [],
    trades: [],
    posts: [],
    comments: [],
    reactions: [],
    reports: [],
    xpEvents: [],
  };
  globalStore.__jrprDemo = empty;

  const users = EXAMPLE_PEOPLE.map((person) => {
    const user = blankUser({ ...person, password: EXAMPLE_PASSWORD, isExample: true });
    user.profile.id = user.id;
    user.profile.createdAt = `${addDays(today, -12)}T12:00:00.000Z`;
    empty.users.push(user);
    return user;
  });
  const [coqui, faro, garita, flamboyan] = users;

  const coquiTrades = [
    seedTrade(coqui, trade("SPY", "long", 500, 506, 10, 2, "Calma / Disciplinado", "A", "Plan de la mañana, tamaño definido antes de entrar.", ""), addDays(today, -5)),
    seedTrade(coqui, trade("QQQ", "long", 430, 424.5, 8, 1.5, "FOMO", "B", "Entré un poco tarde. Lo dejé escrito.", "Entré tarde y lo anoté para no repetir el chase."), addDays(today, -4)),
    seedTrade(coqui, trade("IWM", "long", 210, 214, 10, 1, "Calma / Disciplinado", "A", "Esperé el nivel y salí donde decía el plan.", ""), addDays(today, -3)),
    seedTrade(coqui, trade("AAPL", "short", 190, 186, 5, 1, "Calma / Disciplinado", "A", "Short con riesgo escrito antes de abrir.", ""), addDays(today, -2)),
    seedTrade(coqui, trade("SPY", "long", 508, 503, 6, 1, "Calma / Disciplinado", "A", "El plan se respetó. El precio no acompañó.", "El plan se respetó; el resultado no. No ampliar el tamaño."), addDays(today, -1)),
    seedTrade(coqui, trade("MSFT", "long", 420, 426, 4, 1, "Calma / Disciplinado", "A", "Una sola idea, tamaño pequeño, salida en el objetivo.", ""), today),
  ];
  const faroTrades = [
    seedTrade(faro, trade("SPY", "long", 501, 505, 4, 1, "Calma / Disciplinado", "A", "Mitad del tamaño que había pensado al inicio.", ""), addDays(today, -3)),
    seedTrade(faro, trade("DIA", "long", 400, 404, 4, 1, "Calma / Disciplinado", "A", "Revisé el calendario antes de sentarme.", ""), addDays(today, -2)),
    seedTrade(faro, trade("QQQ", "short", 440, 446, 3, 1, "Miedo", "A", "Corté donde tocaba. No moví el stop.", "Corté en el nivel. La lección es no negociar con el stop."), addDays(today, -1)),
    seedTrade(faro, trade("IWM", "long", 212, 215, 5, 1, "Calma / Disciplinado", "A", "Día corto. Una sola ejecución.", ""), today),
  ];
  const garitaTrades = [
    seedTrade(garita, trade("SPY", "long", 504, 507, 3, 1, "Calma / Disciplinado", "A", "Solo miré. Entré cuando el nivel ya estaba en la nota.", ""), addDays(today, -1)),
    seedTrade(garita, trade("AAPL", "long", 188, 185, 4, 1, "Impaciencia", "B", "Me adelanté unos minutos al nivel.", "Me adelanté. Mañana el nivel se espera, no se adivina."), today),
  ];
  const flamboyanTrades = [
    seedTrade(flamboyan, trade("QQQ", "long", 432, 429, 12, 2, "FOMO", "C", "Perseguí la primera vela.", ""), today),
    seedTrade(flamboyan, trade("SPY", "short", 510, 514, 10, 2, "Revenge trading", "C", "Quise recuperar el trade anterior enseguida.", ""), today),
    seedTrade(flamboyan, trade("TSLA", "long", 250, 255, 4, 1, "Exceso de confianza", "C", "Subí el tamaño porque el anterior 'se sentía fácil'.", ""), today),
    seedTrade(flamboyan, trade("NVDA", "long", 130, 128, 6, 1, "Ansiedad", "C", "Salí antes del plan por ruido.", ""), today),
    seedTrade(flamboyan, trade("IWM", "long", 211, 213, 5, 1, "Calma / Disciplinado", "A", "Este sí estaba en el plan.", ""), today),
    seedTrade(flamboyan, trade("AMD", "short", 140, 144, 6, 1, "Impaciencia", "C", "Sin nivel escrito.", "Sin nivel escrito no hay trade. Hoy lo confirmé."), today),
  ];

  const postCoqui = seedPost(
    coqui,
    coquiTrades[5],
    "Me fui long en MSFT. Una sola idea, tamaño pequeño y salí donde decía el plan.",
  );
  const postCoquiLoss = seedPost(
    coqui,
    coquiTrades[4],
    "Me fui long en SPY. Salió en contra y aun así el rating es A: no moví el tamaño ni el stop.",
  );
  const postFaro = seedPost(
    faro,
    faroTrades[2],
    "Me fui short en QQQ. El precio se fue en contra y corté en el nivel. Dejé la lección en el journal.",
  );
  seedPost(
    garita,
    garitaTrades[1],
    "Me fui long en AAPL antes del nivel. Rating B. La nota de hoy es esperar, no adivinar.",
  );
  seedPost(
    flamboyan,
    flamboyanTrades[1],
    "Me fui short en SPY justo después de un trade flojo. Rating C. Actividad de más no es disciplina.",
  );

  empty.comments.push(
    {
      id: randomUUID(),
      postId: postCoquiLoss.id,
      userId: faro.id,
      body: "Gracias por separar el resultado del proceso. Eso es lo que quiero practicar.",
      createdAt: `${today}T16:00:00.000Z`,
      deletedAt: null,
    },
    {
      id: randomUUID(),
      postId: postFaro.id,
      userId: garita.id,
      body: "¿El corte estaba escrito antes de entrar? Pregunto por el proceso, no por el ticker.",
      createdAt: `${today}T16:10:00.000Z`,
      deletedAt: null,
    },
    {
      id: randomUUID(),
      postId: postCoqui.id,
      userId: flamboyan.id,
      body: "Una idea al día. Lo voy a usar como recordatorio, no como señal.",
      createdAt: `${today}T16:20:00.000Z`,
      deletedAt: null,
    },
  );

  empty.reactions.push(
    { postId: postCoqui.id, userId: faro.id, kind: "disciplina" },
    { postId: postCoqui.id, userId: garita.id, kind: "respeto" },
    { postId: postCoquiLoss.id, userId: garita.id, kind: "aprendizaje" },
    { postId: postCoquiLoss.id, userId: flamboyan.id, kind: "fuego" },
    { postId: postFaro.id, userId: coqui.id, kind: "disciplina" },
  );

  return empty;
}

function trade(
  ticker: string,
  direction: Trade["direction"],
  entry: number,
  exit: number,
  quantity: number,
  fees: number,
  emotion: string,
  rating: Trade["rating"],
  notes: string,
  lesson: string,
): Omit<TradeInput, "isExample" | "tradedOn"> {
  return { ticker, direction, entry, exit, quantity, fees, emotion, rating, notes, lesson };
}
