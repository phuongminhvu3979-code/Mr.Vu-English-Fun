import React, { useEffect, useState } from 'react';
import { BookMarked, CheckCircle2, Lightbulb, Sparkles, Volume2, XCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload, StudentProfile, UnitData } from '../../types';
import { speakEnglish } from '../../utils/speech';
import { gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface GrammarViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const GrammarView: React.FC<GrammarViewProps> = ({ student, unit, onScoreRecorded }) => {
  const [tab, setTab] = useState<'summary' | 'quiz' | 'ai'>('summary');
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

  const quiz = unit.grammar.quickQuiz;
  const gradingItems: GradingItemPayload[] = quiz.map((q, idx) => {
    const picked = answers[idx];
    return {
      question: q.question,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
      isCorrect: picked === q.correctIndex,
    };
  });
  const score = gradingItems.filter((i) => i.isCorrect).length;

  const handleSubmit = async () => {
    setSubmitted(true);
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Grammar`,
      score: `${score}/${quiz.length}`,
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
        skill: 'Grammar (Ngữ pháp trọng tâm)',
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
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
        {[
          { id: 'summary' as const, label: 'Tóm tắt ngữ pháp & Ví dụ' },
          { id: 'quiz' as const, label: 'Bài tập thực hành (4 câu)' },
          { id: 'ai' as const, label: 'Đề AI 4 câu', ai: true },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.ai && <Sparkles className="w-3.5 h-3.5" />}
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'summary' && (
        <div className="space-y-6">
          {unit.grammar.points.map((point) => (
            <section
              key={point.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
            >
              <div className="p-5 sm:p-6 bg-sky-50/60 border-b border-slate-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{point.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{point.subtitleVi}</p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Formula & Examples Table */}
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse min-w-[540px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wide text-slate-500">
                        <th className="px-4 py-3 w-40">Dạng / Cấu trúc</th>
                        <th className="px-4 py-3">Công thức</th>
                        <th className="px-4 py-3">Ví dụ minh họa</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {point.formulaRows.map((row, rIdx) => (
                        <tr key={rIdx} className="align-top">
                          <td className="px-4 py-3.5 font-semibold text-slate-800">{row.label}</td>
                          <td className="px-4 py-3.5">
                            <code className="font-ipa text-xs sm:text-sm font-semibold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg inline-block">
                              {row.formula}
                            </code>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-semibold text-slate-900">{row.example}</p>
                                <p className="text-xs text-slate-600 mt-0.5">{row.exampleVi}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => speakEnglish(row.example)}
                                aria-label="Nghe ví dụ"
                                className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-sky-700 hover:bg-sky-50 flex items-center justify-center shrink-0 cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Notes */}
                {point.notes.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800">Lưu ý quan trọng:</h4>
                    <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                      {point.notes.map((n, i) => (
                        <li key={i} className="leading-relaxed">
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Quick Tips */}
                {point.tips.length > 0 && (
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-sm text-amber-950">
                      {point.tips.map((t, i) => (
                        <p key={i} className="font-medium leading-relaxed">
                          {t}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setTab('quiz')}
              className="px-5 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition cursor-pointer"
            >
              Chuyển sang làm 4 câu bài tập ngữ pháp →
            </button>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="space-y-4">
          {quiz.map((q, qIdx) => {
            const selected = answers[qIdx];
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  Câu {qIdx + 1}. {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isRight = oIdx === q.correctIndex;
                    let cls = 'border-slate-200 bg-slate-50/50 text-slate-800 hover:border-sky-400 hover:bg-sky-50';
                    if (submitted) {
                      if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      else cls = 'border-slate-200 bg-white text-slate-400';
                    } else if (isPicked) {
                      cls = 'border-sky-600 bg-sky-50 text-sky-900 font-semibold ring-1 ring-sky-600';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span>
                          <strong className="mr-1.5">{LETTERS[oIdx]}.</strong>
                          {opt}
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

          {!submitted ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(answers).length < quiz.length}
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp bài ngữ pháp & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={score}
              total={quiz.length}
              items={gradingItems}
              fallbackExplanations={quiz.map((q) => q.explanationVi)}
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
          skillId="grammar"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
