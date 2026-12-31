import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Headphones, Play, Sparkles, Square, XCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload, StudentProfile, UnitData } from '../../types';
import { speakEnglish, stopSpeech } from '../../utils/speech';
import { gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface ListeningViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ListeningView: React.FC<ListeningViewProps> = ({ student, unit, onScoreRecorded }) => {
  const [tab, setTab] = useState<'ex1' | 'ex2' | 'ai'>('ex1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [slowSpeed, setSlowSpeed] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Ex 1: True/False
  const [ex1Ans, setEx1Ans] = useState<Record<number, boolean>>({});
  const [ex1Sub, setEx1Sub] = useState(false);
  const [ex1Ai, setEx1Ai] = useState<AiGradingResult | null>(null);
  const [ex1Load, setEx1Load] = useState(false);
  const [ex1Err, setEx1Err] = useState<string | null>(null);
  const [ex1Synced, setEx1Synced] = useState(false);

  // Ex 2: MCQ A/B/C/D
  const [ex2Ans, setEx2Ans] = useState<Record<number, number>>({});
  const [ex2Sub, setEx2Sub] = useState(false);
  const [ex2Ai, setEx2Ai] = useState<AiGradingResult | null>(null);
  const [ex2Load, setEx2Load] = useState(false);
  const [ex2Err, setEx2Err] = useState<string | null>(null);
  const [ex2Synced, setEx2Synced] = useState(false);

  useEffect(() => {
    stopSpeech();
    setIsPlaying(false);
    setShowTranscript(false);
    setEx1Ans({});
    setEx1Sub(false);
    setEx1Ai(null);
    setEx1Err(null);
    setEx1Synced(false);
    setEx2Ans({});
    setEx2Sub(false);
    setEx2Ai(null);
    setEx2Err(null);
    setEx2Synced(false);
    return () => stopSpeech();
  }, [unit.id]);

  const handleTogglePlay = (script: string) => {
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speakEnglish(script, {
        rate: slowSpeed ? 0.78 : 0.94,
        onEnd: () => setIsPlaying(false),
      });
    }
  };

  const ex1 = unit.listening.exercise1TF;
  const ex1Items: GradingItemPayload[] = ex1.questions.map((q, idx) => {
    const picked = ex1Ans[idx];
    return {
      question: q.statement,
      studentAnswer: picked === undefined ? 'Chưa chọn' : picked ? 'True (Đúng)' : 'False (Sai)',
      correctAnswer: q.isTrue ? 'True (Đúng)' : 'False (Sai)',
      isCorrect: picked === q.isTrue,
      context: ex1.audioScript,
    };
  });
  const ex1Score = ex1Items.filter((i) => i.isCorrect).length;

  const submitEx1 = async () => {
    stopSpeech();
    setIsPlaying(false);
    setEx1Sub(true);

    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Listening 1 (True/False)`,
      score: `${ex1Score}/${ex1.questions.length}`,
    });
    setEx1Synced(true);
    onScoreRecorded?.();

    setEx1Load(true);
    setEx1Err(null);
    try {
      const res = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Listening Bài 1 (Nghe chọn True/False)',
        items: ex1Items,
      });
      setEx1Ai(res);
    } catch (err) {
      setEx1Err(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setEx1Load(false);
    }
  };

  const ex2 = unit.listening.exercise2MCQ;
  const ex2Items: GradingItemPayload[] = ex2.questions.map((q, idx) => {
    const picked = ex2Ans[idx];
    return {
      question: q.question,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
      isCorrect: picked === q.correctIndex,
      context: ex2.audioScript,
    };
  });
  const ex2Score = ex2Items.filter((i) => i.isCorrect).length;

  const submitEx2 = async () => {
    stopSpeech();
    setIsPlaying(false);
    setEx2Sub(true);

    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Listening 2 (A/B/C/D)`,
      score: `${ex2Score}/${ex2.questions.length}`,
    });
    setEx2Synced(true);
    onScoreRecorded?.();

    setEx2Load(true);
    setEx2Err(null);
    try {
      const res = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Listening Bài 2 (Nghe trắc nghiệm A/B/C/D)',
        items: ex2Items,
      });
      setEx2Ai(res);
    } catch (err) {
      setEx2Err(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setEx2Load(false);
    }
  };

  const renderAudioPlayer = (title: string, introVi: string, script: string, canPeekScript: boolean) => (
    <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">{title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{introVi}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleTogglePlay(script)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              isPlaying
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'bg-sky-600 text-white hover:bg-sky-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                Dừng nghe
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Bắt đầu nghe
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              stopSpeech();
              setIsPlaying(false);
              setSlowSpeed((s) => !s);
            }}
            className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
              slowSpeed
                ? 'border-amber-400 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Tốc độ: {slowSpeed ? 'Chậm (0.78x)' : 'Chuẩn (0.94x)'}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-sky-200/70">
        <span className="text-xs text-slate-600">
          {isPlaying
            ? 'Đang phát bài nghe tiếng Anh...'
            : 'Em có thể nghe nhiều lần trước khi chọn đáp án.'}
        </span>

        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:text-sky-900 cursor-pointer"
        >
          {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showTranscript
            ? 'Ẩn lời bài nghe'
            : canPeekScript
            ? 'Xem lời bài nghe (Transcript)'
            : 'Mở gợi ý lời bài nghe'}
        </button>
      </div>

      {showTranscript && (
        <div className="rounded-xl bg-white border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
          {script}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Exercise Switcher */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
        {[
          { id: 'ex1' as const, label: 'Bài tập 1: Tick True / False (4 câu)' },
          { id: 'ex2' as const, label: 'Bài tập 2: Trắc nghiệm A, B, C, D (4 câu)' },
          { id: 'ai' as const, label: 'Đề AI 4 câu', ai: true },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              stopSpeech();
              setIsPlaying(false);
              setShowTranscript(false);
              setTab(item.id);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.ai && <Sparkles className="w-3.5 h-3.5" />}
            {item.label}
          </button>
        ))}
      </div>

      {/* EXERCISE 1: True / False */}
      {tab === 'ex1' && (
        <div className="space-y-5">
          {renderAudioPlayer(ex1.title, ex1.introVi, ex1.audioScript, ex1Sub)}

          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="hidden sm:grid grid-cols-[1fr_110px_110px] bg-slate-50 border-b border-slate-200 px-5 py-3 text-xs font-bold uppercase tracking-wide text-slate-500">
              <span>Nội dung câu hỏi</span>
              <span className="text-center">True (Đúng)</span>
              <span className="text-center">False (Sai)</span>
            </div>

            <div className="divide-y divide-slate-100">
              {ex1.questions.map((q, qIdx) => {
                const selected = ex1Ans[qIdx];
                return (
                  <div
                    key={q.id}
                    className="p-4 sm:px-5 sm:py-4 grid grid-cols-1 sm:grid-cols-[1fr_110px_110px] items-center gap-3"
                  >
                    <p className="text-sm sm:text-base font-medium text-slate-900">
                      <strong className="mr-1.5">Câu {qIdx + 1}.</strong>
                      {q.statement}
                    </p>

                    <div className="flex sm:contents gap-2.5">
                      {[true, false].map((val) => {
                        const isPicked = selected === val;
                        const isRight = val === q.isTrue;
                        let cls = 'border-slate-300 bg-white text-slate-700 hover:border-sky-500 hover:bg-sky-50';
                        if (ex1Sub) {
                          if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                          else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-800 font-bold';
                          else cls = 'border-slate-200 bg-slate-50 text-slate-400';
                        } else if (isPicked) {
                          cls = 'border-sky-600 bg-sky-600 text-white font-bold';
                        }

                        return (
                          <div key={String(val)} className="flex-1 sm:flex-none flex justify-center">
                            <button
                              type="button"
                              disabled={ex1Sub}
                              onClick={() => setEx1Ans((prev) => ({ ...prev, [qIdx]: val }))}
                              className={`min-h-[44px] w-full sm:w-20 rounded-xl border text-xs sm:text-sm transition inline-flex items-center justify-center gap-1 cursor-pointer disabled:cursor-default ${cls}`}
                            >
                              <span>{val ? 'True' : 'False'}</span>
                              {ex1Sub && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                              {ex1Sub && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600" />}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {!ex1Sub ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(ex1Ans).length < ex1.questions.length}
                onClick={submitEx1}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp Bài nghe 1 & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={ex1Score}
              total={ex1.questions.length}
              items={ex1Items}
              fallbackExplanations={ex1.questions.map((q) => q.explanationVi)}
              aiResult={ex1Ai}
              aiLoading={ex1Load}
              aiError={ex1Err}
              scoreSynced={ex1Synced}
              onRetry={() => {
                setEx1Ans({});
                setEx1Sub(false);
                setEx1Ai(null);
                setEx1Err(null);
                setEx1Synced(false);
              }}
            />
          )}
        </div>
      )}

      {/* EXERCISE 2: Multiple Choice A, B, C, D */}
      {tab === 'ex2' && (
        <div className="space-y-5">
          {renderAudioPlayer(ex2.title, ex2.introVi, ex2.audioScript, ex2Sub)}

          <div className="space-y-4">
            {ex2.questions.map((q, qIdx) => {
              const selected = ex2Ans[qIdx];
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
                      if (ex2Sub) {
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
                          disabled={ex2Sub}
                          onClick={() => setEx2Ans((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>
                            <strong className="mr-1.5">{LETTERS[oIdx]}.</strong>
                            {opt}
                          </span>
                          {ex2Sub && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {ex2Sub && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!ex2Sub ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(ex2Ans).length < ex2.questions.length}
                onClick={submitEx2}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp Bài nghe 2 & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={ex2Score}
              total={ex2.questions.length}
              items={ex2Items}
              fallbackExplanations={ex2.questions.map((q) => q.explanationVi)}
              aiResult={ex2Ai}
              aiLoading={ex2Load}
              aiError={ex2Err}
              scoreSynced={ex2Synced}
              onRetry={() => {
                setEx2Ans({});
                setEx2Sub(false);
                setEx2Ai(null);
                setEx2Err(null);
                setEx2Synced(false);
              }}
            />
          )}
        </div>
      )}

      {tab === 'ai' && (
        <AiQuizPanel
          student={student}
          unit={unit}
          skillId="listening"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
