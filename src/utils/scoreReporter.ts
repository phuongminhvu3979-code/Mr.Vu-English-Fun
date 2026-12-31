import type { ClassName, ScoreRecord } from '../types';

export const SCORE_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbwjsXO5ODHWNUDUSNMAwOdqeTRAXMxVgX18LcmzOC_BywfpkGoBXNToDXMkW8WkbVtHMQ/exec';

const HISTORY_STORAGE_KEY = 'gs6_score_history_v1';

export async function reportScore(params: {
  studentName: string;
  studentClass: ClassName;
  topic: string;
  score: string | number;
}): Promise<{ ok: boolean; record: ScoreRecord }> {
  const scoreStr = String(params.score);
  const record: ScoreRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    studentName: params.studentName.trim(),
    studentClass: params.studentClass,
    topic: params.topic,
    score: scoreStr,
    timestamp: new Date().toISOString(),
  };

  saveLocalRecord(record);

  try {
    await fetch(SCORE_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        studentName: record.studentName,
        studentClass: record.studentClass,
        topic: record.topic,
        score: record.score,
      }),
    });
    return { ok: true, record };
  } catch (err) {
    console.error('Score reporting error:', err);
    return { ok: false, record };
  }
}

function saveLocalRecord(record: ScoreRecord): void {
  try {
    const existing = getLocalScoreHistory();
    const updated = [record, ...existing].slice(0, 30);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLocalScoreHistory(): ScoreRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
