import type { IncomingMessage, ServerResponse } from 'http';
import { runGradeAndExplain } from '../../server/aiLogic';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {};
    const data = await runGradeAndExplain(payload);
    res.status(200).json(data);
  } catch (error) {
    console.error('Vercel /api/ai/grade-and-explain error:', error);
    const message = error instanceof Error ? error.message : 'Không thể kết nối AI để giải thích bài làm.';
    res.status(500).json({ error: message });
  }
}
