export type Direction = "long" | "short";
export type Rating = "A" | "B" | "C";
export type ResultKind = "win" | "loss" | "flat";
export type ReactionKind = "fuego" | "disciplina" | "aprendizaje" | "respeto";
export type CharacterId =
  | "coqui"
  | "faro"
  | "garita"
  | "flamboyan"
  | "yunque"
  | "lucero";

export type ReportReason = "spam" | "no_educativo" | "acoso" | "otro";

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  characterId: CharacterId;
  bio: string;
  xp: number;
  streakDays: number;
  lastJournalDate: string | null;
  isExample: boolean;
  createdAt: string;
}

export interface SessionUser extends Profile {
  email: string;
}

export interface JournalTrade extends Trade {
  shared: boolean;
}

export interface Trade {
  id: string;
  userId: string;
  ticker: string;
  direction: Direction;
  entry: number;
  exit: number;
  quantity: number;
  fees: number;
  pnl: number;
  returnPct: number;
  emotion: string;
  rating: Rating;
  notes: string;
  lesson: string;
  tradedOn: string;
  isExample: boolean;
  legacyId: string | null;
  createdAt: string;
}

export interface PublicAuthor {
  id: string;
  username: string;
  displayName: string;
  characterId: CharacterId;
  xp: number;
  streakDays: number;
  isExample: boolean;
}

export interface FeedComment {
  id: string;
  postId: string;
  userId: string;
  body: string;
  createdAt: string;
  author: PublicAuthor;
}

export interface FeedPost {
  id: string;
  userId: string;
  tradeId: string;
  caption: string;
  ticker: string;
  direction: Direction;
  result: ResultKind;
  emotion: string;
  rating: Rating;
  isExample: boolean;
  createdAt: string;
  author: PublicAuthor;
  reactions: Record<ReactionKind, number>;
  myReaction: ReactionKind | null;
  comments: FeedComment[];
  reportedByMe: boolean;
}

export interface XpEvent {
  id: string;
  userId: string;
  kind: string;
  sourceKey: string;
  xp: number;
  createdAt: string;
}

export interface EarnedBadge {
  id: string;
  earnedAt: string;
}

export interface RankParts {
  streak: number;
  process: number;
  winRate: number;
  lessons: number;
  activity: number;
}

export interface RankRow {
  place: number;
  userId: string;
  username: string;
  displayName: string;
  characterId: CharacterId;
  xp: number;
  level: number;
  streakDays: number;
  trades: number;
  wins: number;
  losses: number;
  flats: number;
  winRate: number | null;
  processRate: number | null;
  lessons: number;
  score: number;
  parts: RankParts;
  isExample: boolean;
  winRateWeight: "none" | "partial" | "full";
}

export interface WeekWindow {
  start: string;
  end: string;
  label: string;
  timeZone: "America/Puerto_Rico";
}

export type ActionResult<T = undefined> =
  | { ok: true; message?: string; data?: T }
  | { ok: false; error: string };

export interface TradeInput {
  ticker: string;
  direction: Direction;
  entry: number;
  exit: number;
  quantity: number;
  fees: number;
  emotion: string;
  rating: Rating;
  notes: string;
  lesson: string;
  tradedOn: string;
  isExample?: boolean;
  legacyId?: string | null;
}
