import { v4 as uuidv4 } from 'uuid';
import { STORAGE_KEYS } from '@/lib/storage-keys';
import { getFromStorage, setInStorage, removeFromStorage } from '@/hooks/use-local-storage';
import { MAX_SESSIONS_HISTORY } from '@/lib/constants';
import type {
  InterviewSession,
  SessionConfig,
  UserProfile,
  SessionEntry,
  GeneratedQuestion,
  SubmittedAnswer,
  QuestionFeedback,
} from '@/types';

export function initSession(config: SessionConfig, profile: UserProfile): InterviewSession {
  const session: InterviewSession = {
    id: uuidv4(),
    config,
    userProfileSnapshot: profile,
    entries: [],
    currentQuestionIndex: 0,
    status: 'active',
    startedAt: new Date().toISOString(),
  };
  setInStorage(STORAGE_KEYS.ACTIVE_SESSION, session);
  return session;
}

export function getActiveSession(): InterviewSession | null {
  const session = getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
  if (!session || session.status === 'completed') return null;
  return session;
}

export function getSession(): InterviewSession | null {
  return getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
}

export function saveQuestion(sessionId: string, question: GeneratedQuestion): void {
  const session = getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
  if (!session || session.id !== sessionId) return;

  // If no entry exists for this index, add a placeholder
  const idx = session.currentQuestionIndex;
  if (!session.entries[idx]) {
    (session.entries as Partial<SessionEntry>[])[idx] = { question };
  }
  setInStorage(STORAGE_KEYS.ACTIVE_SESSION, session);
}

export function saveAnswer(sessionId: string, answer: SubmittedAnswer): void {
  const session = getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
  if (!session || session.id !== sessionId) return;

  const idx = session.currentQuestionIndex;
  if (session.entries[idx]) {
    (session.entries[idx] as Partial<SessionEntry>).answer = answer;
  }
  setInStorage(STORAGE_KEYS.ACTIVE_SESSION, session);
}

export function saveFeedback(sessionId: string, questionIndex: number, feedback: QuestionFeedback): void {
  const session = getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
  if (!session || session.id !== sessionId) return;

  if (session.entries[questionIndex]) {
    (session.entries[questionIndex] as Partial<SessionEntry>).feedback = feedback;
  }
  setInStorage(STORAGE_KEYS.ACTIVE_SESSION, session);
}

export function advanceQuestion(sessionId: string): void {
  const session = getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
  if (!session || session.id !== sessionId) return;

  session.currentQuestionIndex += 1;
  setInStorage(STORAGE_KEYS.ACTIVE_SESSION, session);
}

export function completeSession(sessionId: string): InterviewSession | null {
  const session = getFromStorage<InterviewSession>(STORAGE_KEYS.ACTIVE_SESSION);
  if (!session || session.id !== sessionId) return null;

  session.status = 'completed';
  session.completedAt = new Date().toISOString();
  setInStorage(STORAGE_KEYS.ACTIVE_SESSION, session);

  // Add to history
  const history = getFromStorage<InterviewSession[]>(STORAGE_KEYS.SESSION_HISTORY) ?? [];
  const newHistory = [session, ...history].slice(0, MAX_SESSIONS_HISTORY);
  setInStorage(STORAGE_KEYS.SESSION_HISTORY, newHistory);

  return session;
}

export function clearActiveSession(): void {
  removeFromStorage(STORAGE_KEYS.ACTIVE_SESSION);
}

export function getSessionHistory(): InterviewSession[] {
  return getFromStorage<InterviewSession[]>(STORAGE_KEYS.SESSION_HISTORY) ?? [];
}
