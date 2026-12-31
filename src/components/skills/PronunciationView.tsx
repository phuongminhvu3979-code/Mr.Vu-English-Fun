import React, { useMemo, useState } from 'react';
import { CheckCircle2, Search, Sparkles, Volume2, XCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload, StudentProfile, UnitData } from '../../types';
import { speakEnglish } from '../../utils/speech';
import { gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface PronunciationViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const PronunciationView: React.FC<PronunciationViewProps> = ({
  student,
  unit,
  onScoreRecorded,
}) => {
  const [tab, setTab] = useState<'words' | 'quiz' | 'ai'>('words');
  const [search, setSearch] = useState('');
  const [slowMode, setSlowMode] = useState(false);

  // Phonics Quiz State
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<AiGradingResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [scoreSynced, setScoreSynced] = useState(false);

  const filteredVocab = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return unit.vocab;
    return unit.vocab.filter(
      (v) =>
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.ipa.toLowerCase().includes(q)
    );
  }, [unit.vocab, search]);

  const handleSpeak = (text: string) => {
    speakEnglish(text, { rate: slowMode ? 0.72 : 0.92 });
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setAiResult(null);
    setAiError(null);
    setScoreSynced(false);
  };

  const handleSubmitQuiz = async () => {
    const total = unit.phonicsQuiz.length;
    const items: GradingItemPayload[] = unit.phonicsQuiz.map((q, idx) => {
      const picked = answers[idx];
      return {
        question: q.question,
        studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn',
        correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
        isCorrect: picked === q.correctIndex,
      };
    });
    const score = items.filter((i) => i.isCorrect).length;
    setSubmitted(true);

    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Pronunciation`,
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
        skill: 'Pronunciation (Phát âm)',
        items,
      });
      setAiResult(feedback);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const gradingItems: GradingItemPayload[] = unit.phonicsQuiz.map((q, idx) => {
    const picked = answers[idx];
    return {
      question: q.question,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
      isCorrect: picked === q.correctIndex,
    };
  });
  const quizScore = gradingItems.filter((i) => i.isCorrect).length;
  const allAnswered = unit.phonicsQuiz.every((_, idx) => answers[idx] !== undefined);

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setTab('words')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              tab === 'words' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bảng phát âm ({unit.vocab.length} từ)
          </button>
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              tab === 'quiz' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kiểm tra phát âm (4 câu)
          </button>
          <button
            type="button"
            onClick={() => setTab('ai')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              tab === 'ai' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Đề AI 4 câu
          </button>
        </div>

        {tab === 'words' && (
          <button
            type="button"
            onClick={() => setSlowMode((s) => !s)}
            className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
              slowMode
                ? 'border-amber-400 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Tốc độ đọc: {slowMode ? 'Chậm (0.72x)' : 'Chuẩn (0.92x)'}
          </button>
        )}
      </div>

      {tab === 'words' && (
        <div className="space-y-6">
          {/* Unit Key Phonics Sounds */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {unit.phonics.map((sound) => (
              <div key={sound.symbol} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 font-ipa text-xl font-bold text-sky-700">
                    {sound.symbol}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{sound.title}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">{sound.howTo}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {sound.examples.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => handleSpeak(ex.word)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:border-sky-400 hover:bg-sky-50 text-sm transition cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                      <span className="font-semibold text-slate-900">{ex.word}</span>
                      <span className="font-ipa text-xs text-sky-700">{ex.ipa}</span>
                      <span className="text-xs text-slate-500">({ex.meaning})</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900">
              Tất cả từ vựng Unit {unit.id} — Bấm vào loa để nghe phát âm & câu ví dụ
            </h3>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Lọc từ, phiên âm hoặc nghĩa..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          {/* Full Pronunciation List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredVocab.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-sky-300 transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-baseline flex-wrap gap-2">
                      <span className="text-xs font-semibold text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h4 className="text-lg font-bold text-slate-900">{item.word}</h4>
                      <span className="text-xs font-medium text-slate-500">{item.pos}</span>
                    </div>
                    <p className="font-ipa text-sm font-semibold text-sky-700 mt-1">{item.ipa}</p>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{item.meaning}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSpeak(item.word)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 active:scale-[0.98] transition whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Nghe từ
                  </button>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-start justify-between gap-3">
                  <div className="text-xs sm:text-sm space-y-0.5">
                    <p className="font-medium text-slate-900">{item.example}</p>
                    <p className="text-slate-600">{item.exampleVi}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.example)}
                    aria-label="Nghe câu ví dụ"
                    className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-sky-700 hover:bg-sky-50 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="space-y-4">
          {unit.phonicsQuiz.map((q, qIdx) => {
            const selected = answers[qIdx];
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  Câu {qIdx + 1}. {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isCorrectOpt = oIdx === q.correctIndex;
                    let cls = 'border-slate-200 bg-slate-50/50 text-slate-800 hover:border-sky-400 hover:bg-sky-50';
                    if (submitted) {
                      if (isCorrectOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      else cls = 'border-slate-200 bg-white text-slate-400';
                    } else if (isPicked) {
                      cls = 'border-sky-600 bg-sky-50 text-sky-900 font-semibold ring-1 ring-sky-600';
                    }

                    return (
                      <div key={oIdx} className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`min-h-[44px] flex-1 text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>
                            <strong className="mr-1.5">{LETTERS[oIdx]}.</strong>
                            {opt}
                          </span>
                          {submitted && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {submitted && isPicked && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSpeak(opt)}
                          aria-label={`Nghe ${opt}`}
                          className="w-11 h-11 rounded-xl border border-slate-200 bg-white text-sky-700 hover:bg-sky-50 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {!submitted ? (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmitQuiz}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp bài phát âm & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={quizScore}
              total={unit.phonicsQuiz.length}
              items={gradingItems}
              fallbackExplanations={unit.phonicsQuiz.map((q) => q.explanationVi)}
              aiResult={aiResult}
              aiLoading={aiLoading}
              aiError={aiError}
              scoreSynced={scoreSynced}
              onRetry={handleResetQuiz}
            />
          )}
        </div>
      )}

      {tab === 'ai' && (
        <AiQuizPanel
          student={student}
          unit={unit}
          skillId="pronunciation"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
