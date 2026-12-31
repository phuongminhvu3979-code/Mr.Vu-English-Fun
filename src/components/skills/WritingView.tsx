import React, { useEffect, useState } from 'react';
import { CheckCircle2, PenLine, Sparkles, XCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload, StudentProfile, UnitData } from '../../types';
import { gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface WritingViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const WritingView: React.FC<WritingViewProps> = ({ student, unit, onScoreRecorded }) => {
  const [tab, setTab] = useState<'order' | 'ai'>('order');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<AiGradingResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [scoreSynced, setScoreSynced] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setAiResult(null);
    setAiError(null);
    setScoreSynced(false);
  }, [unit.id]);

  const questions = unit.writing.questions;
  const gradingItems: GradingItemPayload[] = questions.map((q, idx) => {
    const picked = answers[idx];
    return {
      question: `Sắp xếp 4 câu sau thành ${q.typeLabel}`,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
      isCorrect: picked === q.correctIndex,
      context: q.sentences.map((s) => `${s.label}. ${s.text}`).join('\n'),
    };
  });
  const score = gradingItems.filter((i) => i.isCorrect).length;

  const handleSubmit = async () => {
    setSubmitted(true);
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Writing`,
      score: `${score}/${questions.length}`,
    });
    setScoreSynced(true);
    onScoreRecorded?.();

    setAiLoading(true);
    setAiError(null);
    try {
      const res = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Writing (Sắp xếp đoạn văn / lá thư 4 câu)',
        items: gradingItems,
      });
      setAiResult(res);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
        <button
          type="button"
          onClick={() => setTab('order')}
          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            tab === 'order' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Sắp xếp đoạn văn / lá thư (4 câu)
        </button>
        <button
          type="button"
          onClick={() => setTab('ai')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            tab === 'ai' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Đề AI 4 câu
        </button>
      </div>

      {tab === 'order' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-sky-900">
            Đọc kỹ 4 câu bị xáo trộn (a, b, c, d) và chọn đáp án <strong>A, B, C hoặc D</strong> để tạo thành một đoạn văn hoặc lá thư hoàn chỉnh, mạch lạc nhất.
          </div>

          <div className="space-y-5">
            {questions.map((q, qIdx) => {
              const selected = answers[qIdx];
              return (
                <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-700">
                    <PenLine className="w-4 h-4" />
                    Câu {qIdx + 1} · {q.typeLabel}
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-sm sm:text-base">
                    {q.greeting && (
                      <p className="font-semibold text-slate-900 italic">{q.greeting}</p>
                    )}

                    <div className="space-y-2">
                      {q.sentences.map((s) => (
                        <p key={s.label} className="text-slate-800 leading-relaxed">
                          <span className="inline-block w-6 font-bold text-sky-700">{s.label}.</span>
                          {s.text}
                        </p>
                      ))}
                    </div>

                    {q.closing && (
                      <p className="font-semibold text-slate-900 italic pt-1">{q.closing}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = selected === oIdx;
                      const isRight = oIdx === q.correctIndex;
                      let cls = 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50';
                      if (submitted) {
                        if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                        else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                        else cls = 'border-slate-200 bg-white text-slate-400';
                      } else if (isPicked) {
                        cls = 'border-sky-600 bg-sky-50 text-sky-900 font-bold ring-1 ring-sky-600';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-sm transition flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>
                            <strong>{LETTERS[oIdx]}.</strong> {opt}
                          </span>
                          {submitted && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {submitted && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(answers).length < questions.length}
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp bài luyện viết & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={score}
              total={questions.length}
              items={gradingItems}
              fallbackExplanations={questions.map((q) => q.explanationVi)}
              aiResult={aiResult}
              aiLoading={aiLoading}
              aiError={aiError}
              scoreSynced={scoreSynced}
              onRetry={() => {
                setAnswers({});
                setSubmitted(false);
                setAiResult(null);
                setAiError(null);
                setScoreSynced(false);
              }}
            />
          )}
        </div>
      )}

      {tab === 'ai' && (
        <AiQuizPanel
          student={student}
          unit={unit}
          skillId="writing"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
