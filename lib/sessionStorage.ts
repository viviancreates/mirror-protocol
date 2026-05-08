import { SessionSummary } from "../types/sessions";

export type SavedMirrorSession = {
  id: string;
  createdAt: string;
  summary: SessionSummary;
};

const STORAGE_KEY = "mirror_sessions";

export function saveMirrorSession(summary: SessionSummary) {
  const existingSessions = getMirrorSessions();

  const newSession: SavedMirrorSession = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    summary,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([newSession, ...existingSessions])
  );

  return newSession;
}

export function getMirrorSessions(): SavedMirrorSession[] {
  if (typeof window === "undefined") {
    return [];
  }

  const savedSessions = localStorage.getItem(STORAGE_KEY);

  if (!savedSessions) {
    return [];
  }

  return JSON.parse(savedSessions);
}