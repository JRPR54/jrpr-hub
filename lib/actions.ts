"use server";

import {
  addComment,
  addLesson,
  createTrade,
  deleteComment,
  deletePost,
  deleteTrade,
  importLegacy,
  loadClassicExamples,
  publishTrade,
  reactToPost,
  reportPost,
  signIn,
  signOut,
  signUp,
  updateProfile,
} from "@/lib/data";
import type { LegacyJournalRow } from "@/lib/legacy";
import type { ReactionKind, TradeInput } from "@/lib/types";

export async function signUpAction(input: {
  email: string;
  password: string;
  username: string;
  displayName: string;
  characterId: string;
  bio: string;
}) {
  return signUp(input);
}

export async function signInAction(email: string, password: string) {
  return signIn(email, password);
}

export async function signOutAction() {
  await signOut();
}

export async function updateProfileAction(input: {
  displayName: string;
  bio: string;
  characterId: string;
}) {
  return updateProfile(input);
}

export async function createTradeAction(input: TradeInput) {
  return createTrade(input);
}

export async function deleteTradeAction(tradeId: string) {
  return deleteTrade(tradeId);
}

export async function addLessonAction(tradeId: string, lesson: string) {
  return addLesson(tradeId, lesson);
}

export async function importLegacyAction(rows: LegacyJournalRow[]) {
  return importLegacy(rows);
}

export async function loadExamplesAction() {
  return loadClassicExamples();
}

export async function publishTradeAction(tradeId: string, caption: string) {
  return publishTrade(tradeId, caption);
}

export async function deletePostAction(postId: string) {
  return deletePost(postId);
}

export async function reportPostAction(postId: string, reason: string, note: string) {
  return reportPost(postId, reason, note);
}

export async function reactAction(postId: string, kind: ReactionKind) {
  return reactToPost(postId, kind);
}

export async function commentAction(postId: string, body: string) {
  return addComment(postId, body);
}

export async function deleteCommentAction(commentId: string) {
  return deleteComment(commentId);
}
