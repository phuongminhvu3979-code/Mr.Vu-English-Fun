import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw, Sparkles, XCircle } from 'lucide-react';
import type {
  AiGeneratedQuiz,
  AiGradingResult,
  GradingItemPayload,
  SkillId,
  StudentProfile,
  UnitData,
} from '../types';
import { generateAiQuiz, gradeAndExplainWithAi } from '../utils/aiClient';
import { reportScore } from '../utils/scoreReporter';
import { getSkillMeta } from '../data/curriculum';
import { AiFeedbackPanel } from './AiFeedbackPanel';

interface AiQuizPanelProps {
  student: StudentProfile;
  unit: UnitData;
  skillId: SkillId;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const AiQuizPanel: React.FC<AiQuizPanelProps> = ({
  student,
  unit,
  skillId,
  onScoreRecorded,
}) => {
  const skillMeta = getSkillMeta(skillId);
  const [quiz, setQuiz] = useState<AiGeneratedQuiz | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<AiGradingResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [scoreSynced, setScoreSynced] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    setGenError(null);
    setQuiz(null);
    setAnswers({});
    setSubmitted(false);
    setAiResult(null);
    setAiError(null);
    setScoreSynced(false);

    try {
      const sampleVocab = unit.vocab.slice(0, 14).map((v) => v.word);
      const data = await generateAiQuiz({
        studentClass: student.studentClass,
        unitId: unit.id,
        unitTitle: unit.title,
        skill: `${skillMeta.label} (${skillMeta.viLabel})`,
        topicDetails: `${unit.summary}. Key vocabulary: ${sampleVocab.join(', ')}`,
      });
      setQuiz(data);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Không thể tạo câu hỏi AI lúc này.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSubmit = async () => {
    if (!quiz) return;
    const total = quiz.questions.length;
    const gradingItems: GradingItemPayload[] = quiz.questions.map((q, idx) => {
      const picked = answers[idx];
      const studentAns = picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa trả lời';
      const correctAns = `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`;
      return {
        question: q.question,
        studentAnswer: studentAns,
        correctAnswer: correctAns,
        isCorrect: picked === q.correctIndex,
        context: quiz.passage,
      };
    });

    const score = gradingItems.filter((item) => item.isCorrect).length;
    setSubmitted(true);

    // Automatically POST score to Google Apps Script
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - ${skillMeta.label} (AI 4 câu)`,
      score: `${score}/${total}`,
    });
    setScoreSynced(true);
    onScoreRecorded?.();

    // Ask Gemini to grade, explain errors in Vietnamese, and encourage
    setAiLoading(true);
    setAiError(null);
    try {
      const feedback = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: `${skillMeta.label} (Đề AI 4 câu)`,
        items: gradingItems,
      });
      setAiResult(feedback);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const allAnswered = quiz ? quiz.questions.every((_, idx) => answers[idx] !== undefined) : false;

  const gradingItems: GradingItemPayload[] = quiz
    ? quiz.questions.map((q, idx) => {
        const picked = answers[idx];
        return {
          question: q.question,
          studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa trả lời',
          correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
          isCorrect: picked === q.correctIndex,
        };
      })
    : [];
  const score = gradingItems.filter((i) => i.isCorrect).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-700">
            <Sparkles className="w-4 h-4" />
            Luyện tập ngẫu nhiên với Gemini AI
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            Tạo bộ 4 câu trắc nghiệm mới — Unit {unit.id}: {unit.title}
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Phù hợp trình độ lớp {student.studentClass} · Kỹ năng {skillMeta.label} ({skillMeta.viLabel}).
            Sau khi nộp bài, AI sẽ chấm điểm, giải thích lỗi sai bằng tiếng Việt và tự động gửi điểm thống kê.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-60 transition whitespace-nowrap shrink-0 cursor-pointer"
        >
          {generating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Đang tạo 4 câu hỏi...
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4" />
              {quiz ? 'Tạo 4 câu hỏi mới' : 'Tạo ngay 4 câu hỏi AI'}
            </>
          )}
        </button>
      </div>

      {genError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Không tạo được câu hỏi AI</p>
            <p className="mt-0.5">{genError}</p>
          </div>
        </div>
      )}

      {quiz && (
        <div className="space-y-5 pt-2 border-t border-slate-100">
          <div>
            <h4 className="text-base font-bold text-slate-900">{quiz.quizTitle}</h4>
            {quiz.passage && (
              <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                {quiz.passage}
              </div>
            )}
          </div>

          <div className="space-y-4">
            {quiz.questions.map((q, qIdx) => {
              const selected = answers[qIdx];
              return (
                <div key={qIdx} className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5">
                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    Câu {qIdx + 1}. {q.question}
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = selected === oIdx;
                      const isCorrectOpt = oIdx === q.correctIndex;
                      let btnStyle =
                        'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/50';
                      if (submitted) {
                        if (isCorrectOpt) {
                          btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isPicked && !isCorrectOpt) {
                          btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else {
                          btnStyle = 'border-slate-200 bg-white text-slate-500 opacity-75';
                        }
                      } else if (isPicked) {
                        btnStyle = 'border-sky-600 bg-sky-50 text-sky-900 font-semibold ring-1 ring-sky-600';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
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
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p className="text-xs text-slate-500">
                Đã chọn {Object.keys(answers).length}/{quiz.questions.length} câu hỏi
              </p>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp bài & nhờ AI chấm điểm
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={score}
              total={quiz.questions.length}
              items={gradingItems}
              fallbackExplanations={quiz.questions.map((q) => q.explanationVi)}
              aiResult={aiResult}
              aiLoading={aiLoading}
              aiError={aiError}
              scoreSynced={scoreSynced}
              onRetry={handleGenerate}
              retryLabel="Tạo 4 câu AI khác"
            />
          )}
        </div>
      )}
    </div>
  );
};
