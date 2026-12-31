import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '2mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY chưa được cấu hình trên máy chủ.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function parseJsonOutput<T>(rawText: string | undefined): T {
  const cleaned = (rawText ?? '').trim().replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  if (!cleaned) {
    throw new Error('AI không trả về dữ liệu.');
  }
  return JSON.parse(cleaned) as T;
}

app.post('/api/ai/generate-quiz', async (req, res) => {
  try {
    const { studentClass, unitId, unitTitle, skill, topicDetails } = req.body ?? {};
    if (!unitTitle || !skill) {
      res.status(400).json({ error: 'Thiếu thông tin Unit hoặc Kỹ năng.' });
      return;
    }

    const ai = getAiClient();
    const nonce = Math.floor(Math.random() * 100000);

    const prompt = `Tạo ngẫu nhiên đúng 4 câu hỏi trắc nghiệm tiếng Anh (A, B, C, D) mới mẻ (mã ngẫu nhiên #${nonce}) dành cho học sinh lớp ${studentClass || '6'} theo sách giáo khoa Tiếng Anh 6 Global Success (CT GDPT 2018).
Unit: Unit ${unitId || 1} - ${unitTitle}.
Kỹ năng / Chủ đề: ${skill}.
${topicDetails ? `Trọng tâm kiến thức: ${topicDetails}` : ''}

Yêu cầu chất lượng:
- Đúng chuẩn kiến thức lớp 6 Global Success, ngôn ngữ tự nhiên, rõ ràng, phù hợp lứa tuổi 11-12 tuổi.
- Mỗi câu có đúng 4 lựa chọn A, B, C, D trong mảng "options" (chỉ ghi nội dung đáp án, không cần lặp chữ A. B. C. D. ở đầu).
- Nếu kỹ năng là Reading, viết 1 đoạn thông báo ngắn hoặc đoạn văn ~80-100 từ trong "passage" dùng chung cho câu đầu hoặc từng câu.
- Nếu kỹ năng là Speaking hoặc Writing, tạo các câu sắp xếp hội thoại hoặc sắp xếp 4 câu thành đoạn văn/lá thư có nghĩa với các đáp án thứ tự (ví dụ: b-a-c-d).
- Cung cấp giải thích ngắn bằng tiếng Việt trong "explanationVi" và đáp án đúng theo chỉ số 0, 1, 2, hoặc 3 trong "correctIndex".`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'Bạn là giáo viên Tiếng Anh THCS xuất sắc, chuyên giảng dạy bộ sách Global Success lớp 6 tại Việt Nam. Luôn trả về đúng định dạng JSON theo schema.',
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            quizTitle: { type: 'string' },
            passage: { type: 'string' },
            questions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  question: { type: 'string' },
                  options: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                  correctIndex: { type: 'integer' },
                  explanationVi: { type: 'string' },
                },
                required: ['question', 'options', 'correctIndex', 'explanationVi'],
              },
            },
          },
          required: ['quizTitle', 'questions'],
        },
      },
    });

    const data = parseJsonOutput<{
      quizTitle: string;
      passage?: string;
      questions: Array<{
        question: string;
        options: string[];
        correctIndex: number;
        explanationVi: string;
      }>;
    }>(interaction.output_text);

    res.json(data);
  } catch (error) {
    console.error('Error in /api/ai/generate-quiz:', error);
    const message = error instanceof Error ? error.message : 'Không thể tạo câu hỏi từ AI lúc này.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/grade-and-explain', async (req, res) => {
  try {
    const { studentName, studentClass, unitTitle, skill, score, total, items } = req.body ?? {};
    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Thiếu danh sách câu trả lời để chấm điểm.' });
      return;
    }

    const ai = getAiClient();
    const formattedItems = items
      .map(
        (
          item: {
            question: string;
            studentAnswer: string;
            correctAnswer: string;
            isCorrect: boolean;
            context?: string;
          },
          idx: number
        ) =>
          `Câu ${idx + 1}: ${item.question}\n` +
          (item.context ? `Ngữ cảnh: ${item.context}\n` : '') +
          `Học sinh chọn: ${item.studentAnswer}\n` +
          `Đáp án đúng: ${item.correctAnswer}\n` +
          `Kết quả: ${item.isCorrect ? 'ĐÚNG' : 'SAI'}`
      )
      .join('\n\n');

    const prompt = `Học sinh: ${studentName || 'Em'} (Lớp ${studentClass || '6'}).
Chủ đề: ${unitTitle || 'Global Success 6'} - Kỹ năng: ${skill || 'English'}.
Điểm số: ${score}/${total}.

Chi tiết bài làm:
${formattedItems}

Hãy chấm điểm, nhận xét và giải thích từng câu bằng tiếng Việt thật gần gũi, dễ hiểu cho học sinh lớp 6:
1. "encouragement": Một lời khích lệ ấm áp, chân thành gọi tên học sinh (1-2 câu).
2. "overallSummary": Nhận xét ngắn gọn điểm mạnh và 1 mẹo nhỏ để học tốt hơn (1-2 câu).
3. "explanations": Mảng có đúng ${items.length} phần tử tương ứng với từng câu từ 1 đến ${items.length}:
   - "questionNumber": số thứ tự câu (1, 2, ...).
   - "isCorrect": true hoặc false khớp với kết quả.
   - "explanationVi": Nếu học sinh làm SAI, giải thích rõ vì sao đáp án đã chọn chưa đúng và vì sao đáp án đúng là chính xác bằng tiếng Việt dễ hiểu cho lớp 6. Nếu làm ĐÚNG, khen ngắn và củng cố kiến thức (1-2 câu).`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'Bạn là cô/thầy giáo Tiếng Anh lớp 6 thân thiện, tận tâm, luôn giải thích ngữ pháp/từ vựng bằng tiếng Việt thật dễ hiểu và khích lệ tinh thần học sinh.',
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            encouragement: { type: 'string' },
            overallSummary: { type: 'string' },
            explanations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  questionNumber: { type: 'integer' },
                  isCorrect: { type: 'boolean' },
                  explanationVi: { type: 'string' },
                },
                required: ['questionNumber', 'isCorrect', 'explanationVi'],
              },
            },
          },
          required: ['encouragement', 'overallSummary', 'explanations'],
        },
      },
    });

    const data = parseJsonOutput<{
      encouragement: string;
      overallSummary: string;
      explanations: Array<{
        questionNumber: number;
        isCorrect: boolean;
        explanationVi: string;
      }>;
    }>(interaction.output_text);

    res.json(data);
  } catch (error) {
    console.error('Error in /api/ai/grade-and-explain:', error);
    const message = error instanceof Error ? error.message : 'Không thể kết nối AI để giải thích bài làm.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/speaking-feedback', async (req, res) => {
  try {
    const { studentName, studentClass, unitTitle, promptQuestion, studentResponse } = req.body ?? {};
    if (!studentResponse || !promptQuestion) {
      res.status(400).json({ error: 'Vui lòng nhập hoặc nói câu trả lời trước khi gửi.' });
      return;
    }

    const ai = getAiClient();
    const prompt = `Học sinh: ${studentName || 'Em'} (Lớp ${studentClass || '6'}).
Chủ đề: ${unitTitle}.
Câu hỏi gợi ý nói: "${promptQuestion}"
Câu trả lời của học sinh: "${studentResponse}"

Hãy chấm điểm câu nói/viết của học sinh theo thang điểm 10 (số nguyên từ 1 đến 10), nhận xét lỗi sai (nếu có) bằng tiếng Việt dễ hiểu, khích lệ học sinh và gợi ý 1 câu nói tiếng Anh tự nhiên mẫu để học sinh luyện đọc theo.`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'Bạn là giáo viên Tiếng Anh lớp 6 vui vẻ, luôn khích lệ học sinh tự tin giao tiếp tiếng Anh.',
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            scoreOutOf10: { type: 'integer' },
            encouragement: { type: 'string' },
            feedbackVi: { type: 'string' },
            improvedSentence: { type: 'string' },
          },
          required: ['scoreOutOf10', 'encouragement', 'feedbackVi', 'improvedSentence'],
        },
      },
    });

    const data = parseJsonOutput<{
      scoreOutOf10: number;
      encouragement: string;
      feedbackVi: string;
      improvedSentence: string;
    }>(interaction.output_text);

    res.json(data);
  } catch (error) {
    console.error('Error in /api/ai/speaking-feedback:', error);
    const message = error instanceof Error ? error.message : 'Không thể chấm bài nói lúc này.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
