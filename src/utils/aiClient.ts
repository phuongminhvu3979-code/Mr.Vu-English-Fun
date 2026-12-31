import type {
  AiGeneratedQuiz,
  AiGradingResult,
  AiSpeakingFeedback,
  GradingItemPayload,
} from '../types';

export async function generateAiQuiz(payload: {
  studentClass: string;
  unitId: number;
  unitTitle: string;
  skill: string;
  topicDetails?: string;
}): Promise<AiGeneratedQuiz> {
  const res = await fetch('/api/ai/generate-quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Không thể tạo câu hỏi từ Gemini AI.');
  }
  return data as AiGeneratedQuiz;
}

export async function gradeAndExplainWithAi(payload: {
  studentName: string;
  studentClass: string;
  unitTitle: string;
  skill: string;
  score?: number;
  total?: number;
  items: GradingItemPayload[];
}): Promise<AiGradingResult> {
  const total = payload.total ?? payload.items.length;
  const score = payload.score ?? payload.items.filter((i) => i.isCorrect).length;
  const res = await fetch('/api/ai/grade-and-explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, score, total }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Không thể lấy lời giải thích từ Gemini AI.');
  }
  return data as AiGradingResult;
}

export async function getAiSpeakingFeedback(payload: {
  studentName: string;
  studentClass: string;
  unitTitle: string;
  promptQuestion: string;
  studentResponse: string;
}): Promise<AiSpeakingFeedback> {
  const res = await fetch('/api/ai/speaking-feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Không thể nhận xét bài nói lúc này.');
  }
  return data as AiSpeakingFeedback;
}
