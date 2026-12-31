import React from 'react';
import { Award, CheckCircle2, CloudCheck, Loader2, RotateCcw, Sparkles, XCircle, AlertCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload } from '../types';

interface AiFeedbackPanelProps {
  score: number;
  total: number;
  items: GradingItemPayload[];
  fallbackExplanations?: string[];
  aiResult: AiGradingResult | null;
  aiLoading: boolean;
  aiError: string | null;
  scoreSynced: boolean;
  onRetry?: () => void;
  retryLabel?: string;
}

export const AiFeedbackPanel: React.FC<AiFeedbackPanelProps> = ({
  score,
  total,
  items,
  fallbackExplanations = [],
  aiResult,
  aiLoading,
  aiError,
  scoreSynced,
  onRetry,
  retryLabel = 'Làm lại bài này',
}) => {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <section
      aria-label="Kết quả và nhận xét từ AI"
      className="mt-6 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
    >
      {/* Score Summary Header */}
      <div className="p-5 sm:p-6 bg-sky-50/70 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Kết quả bài làm</p>
            <div className="flex items-baseline gap-3 mt-0.5">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                {score}/{total} câu đúng
              </span>
              <span className="text-sm font-semibold text-sky-700 tabular-nums">({pct}%)</span>
            </div>
            {scoreSynced && (
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CloudCheck className="w-4 h-4 shrink-0" />
                Đã tự động lưu điểm thống kê của em
              </p>
            )}
          </div>
        </div>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 active:scale-[0.99] transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {retryLabel}
          </button>
        )}
      </div>

      {/* AI Encouragement & Summary */}
      <div className="p-5 sm:p-6 space-y-5">
        {aiLoading ? (
          <div className="flex items-center gap-3 rounded-xl bg-sky-50 border border-sky-200 px-4 py-4 text-sky-800">
            <Loader2 className="w-5 h-5 animate-spin shrink-0" />
            <p className="text-sm font-medium">
              Gia sư AI đang chấm bài, giải thích lỗi sai bằng tiếng Việt và gửi lời khích lệ cho em...
            </p>
          </div>
        ) : aiError ? (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3.5 text-amber-900 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
            <div className="text-sm">
              <p className="font-semibold">Không thể kết nối gia sư AI lúc này</p>
              <p className="text-amber-800 mt-0.5">
                {aiError} Dưới đây là đáp án đúng và giải thích chuẩn theo sách giáo khoa Global Success 6.
              </p>
            </div>
          </div>
        ) : aiResult ? (
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-4 py-4">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
              <Sparkles className="w-4 h-4 shrink-0" />
              Nhận xét & khích lệ từ Gia sư AI
            </div>
            <p className="mt-1.5 text-slate-900 font-semibold text-base leading-relaxed">
              {aiResult.encouragement}
            </p>
            <p className="mt-1 text-slate-700 text-sm leading-relaxed">{aiResult.overallSummary}</p>
          </div>
        ) : null}

        {/* Detailed Question Explanations */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-800">Giải thích chi tiết từng câu</h4>
          {items.map((item, idx) => {
            const aiExp = aiResult?.explanations.find((e) => e.questionNumber === idx + 1)?.explanationVi;
            const textExplanation = aiExp || fallbackExplanations[idx] || '';

            return (
              <div
                key={idx}
                className={`rounded-xl border p-4 ${
                  item.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/40'
                    : 'border-rose-200 bg-rose-50/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">
                    Câu {idx + 1}: {item.question}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${
                      item.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {item.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Đúng
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        Chưa đúng
                      </>
                    )}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-700">
                  <span>
                    Em chọn: <strong className="text-slate-900">{item.studentAnswer}</strong>
                  </span>
                  {!item.isCorrect && (
                    <span>
                      Đáp án đúng: <strong className="text-emerald-700">{item.correctAnswer}</strong>
                    </span>
                  )}
                </div>

                {textExplanation && (
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{textExplanation}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
