import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { runGenerateQuiz, runGradeAndExplain, runSpeakingFeedback } from './server/aiLogic';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '2mb' }));

app.post('/api/ai/generate-quiz', async (req, res) => {
  try {
    const data = await runGenerateQuiz(req.body ?? {});
    res.json(data);
  } catch (error) {
    console.error('Error in /api/ai/generate-quiz:', error);
    const message = error instanceof Error ? error.message : 'Không thể tạo câu hỏi từ AI lúc này.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/grade-and-explain', async (req, res) => {
  try {
    const data = await runGradeAndExplain(req.body ?? {});
    res.json(data);
  } catch (error) {
    console.error('Error in /api/ai/grade-and-explain:', error);
    const message = error instanceof Error ? error.message : 'Không thể kết nối AI để giải thích bài làm.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/speaking-feedback', async (req, res) => {
  try {
    const data = await runSpeakingFeedback(req.body ?? {});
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
