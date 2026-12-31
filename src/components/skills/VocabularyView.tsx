import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, RefreshCw, Sparkles, Volume2, XCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload, StudentProfile, UnitData, VocabItem } from '../../types';
import { VocabIllustration } from '../VocabIllustration';
import { speakEnglish } from '../../utils/speech';
import { gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface VocabularyViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

interface PictureQuestion {
  target: VocabItem;
  options: VocabItem[]; // 4 choices
  correctIndex: number;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildPictureQuiz(vocab: VocabItem[], count: number): PictureQuestion[] {
  const selectedTargets = shuffle(vocab).slice(0, Math.min(count, vocab.length));
  return selectedTargets.map((target) => {
    const distractors = shuffle(vocab.filter((v) => v.id !== target.id)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    const correctIndex = options.findIndex((o) => o.id === target.id);
    return { target, options, correctIndex };
  });
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({ student, unit, onScoreRecorded }) => {
  const [mode, setMode] = useState<'quiz4' | 'all' | 'ai'>('quiz4');
  const [roundSeed, setRoundSeed] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const questions = useMemo(
    () => buildPictureQuiz(unit.vocab, 4),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [unit.id, roundSeed]
  );

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<AiGradingResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [scoreSynced, setScoreSynced] = useState(false);

  const resetQuiz = () => {
    setRoundSeed((s) => s + 1);
    setAnswers({});
    setSubmitted(false);
    setAiResult(null);
    setAiError(null);
    setScoreSynced(false);
  };

  const handleSubmit = async () => {
    const total = questions.length;
    const items: GradingItemPayload[] = questions.map((q, idx) => {
      const picked = answers[idx];
      const pickedWord = picked !== undefined ? q.options[picked].word : 'Chưa chọn';
      return {
        question: `Nhìn tranh gợi ý (nghĩa: ${q.target.meaning}) và chọn từ tiếng Anh đúng`,
        studentAnswer: pickedWord,
        correctAnswer: `${q.target.word} (${q.target.meaning})`,
        isCorrect: picked === q.correctIndex,
        context: `Ví dụ: ${q.target.example}`,
      };
    });

    const score = items.filter((i) => i.isCorrect).length;
    setSubmitted(true);

    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Vocabulary`,
      score: `${score}/${total}`,
    });
    setScoreSynced(true);
    onScoreRecorded?.();

    setAiLoading(true);
    setAiError(null);
    try {
      const feedback = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Vocabulary (Nhìn tranh chọn 1 trong 4 từ)',
        items,
      });
      setAiResult(feedback);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const allAnswered = questions.every((_, idx) => answers[idx] !== undefined);
  const gradingItems: GradingItemPayload[] = questions.map((q, idx) => {
    const picked = answers[idx];
    return {
      question: `Bức tranh gợi ý nghĩa "${q.target.meaning}"`,
      studentAnswer: picked !== undefined ? q.options[picked].word : 'Chưa chọn',
      correctAnswer: `${q.target.word} (${q.target.meaning})`,
      isCorrect: picked === q.correctIndex,
    };
  });
  const score = gradingItems.filter((i) => i.isCorrect).length;

  const filteredVocab = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return unit.vocab;
    return unit.vocab.filter(
      (v) =>
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
    );
  }, [unit.vocab, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('quiz4')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              mode === 'quiz4' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Nhìn tranh chọn từ (4 câu)
          </button>
          <button
            type="button"
            onClick={() => setMode('all')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              mode === 'all' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kho từ vựng ({unit.vocab.length} từ)
          </button>
          <button
            type="button"
            onClick={() => setMode('ai')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              mode === 'ai' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Đề AI 4 câu
          </button>
        </div>

        {mode === 'quiz4' && (
          <button
            type="button"
            onClick={resetQuiz}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4" />
            Đổi bộ 4 tranh khác
          </button>
        )}
      </div>

      {mode === 'quiz4' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-sky-900">
            Quan sát đồng thời <strong>bức tranh minh họa</strong> và <strong>4 từ gợi ý (A, B, C, D)</strong> để chọn từ tiếng Anh đúng nhất. Nộp bài để Gia sư AI chấm điểm và giải thích chi tiết nhé!
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {questions.map((q, qIdx) => {
              const selected = answers[qIdx];
              return (
                <div
                  key={`${q.target.id}-${roundSeed}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Câu {qIdx + 1} / {questions.length}</span>
                    <span>Chủ đề: {q.target.category}</span>
                  </div>

                  {/* Picture + 4 choices displayed simultaneously */}
                  <div className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-4 items-center">
                    <div className="space-y-2">
                      <VocabIllustration visualKey={q.target.visualKey} className="w-full aspect-[4/3]" />
                      <p className="text-center text-xs font-medium text-slate-600">
                        Gợi ý: <span className="text-slate-900 font-semibold">{q.target.meaning}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = selected === oIdx;
                        const isCorrectOpt = oIdx === q.correctIndex;
                        let style =
                          'border-slate-200 bg-slate-50/60 text-slate-900 hover:border-sky-400 hover:bg-sky-50';
                        if (submitted) {
                          if (isCorrectOpt) {
                            style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                          } else if (isPicked && !isCorrectOpt) {
                            style = 'border-rose-400 bg-rose-50 text-rose-900';
                          } else {
                            style = 'border-slate-200 bg-white text-slate-400';
                          }
                        } else if (isPicked) {
                          style = 'border-sky-600 bg-sky-50 text-sky-900 font-semibold ring-1 ring-sky-600';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={submitted}
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`min-h-[44px] w-full text-left px-3.5 py-2 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                          >
                            <span>
                              <strong className="mr-2">{LETTERS[oIdx]}.</strong>
                              {opt.word}
                            </span>
                            {submitted && isCorrectOpt && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {submitted && isPicked && !isCorrectOpt && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p className="text-sm text-slate-600">
                Đã chọn <strong>{Object.keys(answers).length}/{questions.length}</strong> câu
              </p>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp bài & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={score}
              total={questions.length}
              items={gradingItems}
              fallbackExplanations={questions.map(
                (q) => `"${q.target.word}" (${q.target.ipa}) có nghĩa là "${q.target.meaning}". Ví dụ: ${q.target.example}`
              )}
              aiResult={aiResult}
              aiLoading={aiLoading}
              aiError={aiError}
              scoreSynced={scoreSynced}
              onRetry={resetQuiz}
              retryLabel="Luyện 4 từ tiếp theo"
            />
          )}
        </div>
      )}

      {mode === 'all' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <BookOpen className="w-4 h-4 text-sky-600" />
              Toàn bộ <strong>{unit.vocab.length}</strong> từ vựng trọng tâm của Unit {unit.id}
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt..."
              className="w-full sm:w-72 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVocab.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col gap-3 hover:border-sky-300 transition"
              >
                <div className="flex items-start gap-3">
                  <VocabIllustration visualKey={item.visualKey} className="w-20 h-16 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-slate-900 text-base leading-snug">{item.word}</h4>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word)}
                        aria-label={`Nghe phát âm ${item.word}`}
                        className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-ipa text-xs text-sky-700 mt-0.5">
                      {item.ipa} · <span className="text-slate-500 font-sans">{item.pos}</span>
                    </p>
                    <p className="text-sm font-medium text-slate-800 mt-1">{item.meaning}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'ai' && (
        <AiQuizPanel
          student={student}
          unit={unit}
          skillId="vocabulary"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
