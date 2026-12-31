import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Sparkles, Volume2, XCircle } from 'lucide-react';
import type { AiGradingResult, GradingItemPayload, StudentProfile, UnitData } from '../../types';
import { CommunitySign } from '../CommunitySign';
import { speakEnglish, stopSpeech } from '../../utils/speech';
import { gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface ReadingViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

type ReadingTab = 'part1' | 'part2' | 'part3' | 'ai';

export const ReadingView: React.FC<ReadingViewProps> = ({ student, unit, onScoreRecorded }) => {
  const [tab, setTab] = useState<ReadingTab>('part1');

  // Part 1 state (Notice MCQ)
  const [p1Ans, setP1Ans] = useState<Record<number, number>>({});
  const [p1Sub, setP1Sub] = useState(false);
  const [p1Ai, setP1Ai] = useState<AiGradingResult | null>(null);
  const [p1Load, setP1Load] = useState(false);
  const [p1Err, setP1Err] = useState<string | null>(null);
  const [p1Synced, setP1Synced] = useState(false);

  // Part 2 state (Passage True/False)
  const [p2Ans, setP2Ans] = useState<Record<number, boolean>>({});
  const [p2Sub, setP2Sub] = useState(false);
  const [p2Ai, setP2Ai] = useState<AiGradingResult | null>(null);
  const [p2Load, setP2Load] = useState(false);
  const [p2Err, setP2Err] = useState<string | null>(null);
  const [p2Synced, setP2Synced] = useState(false);

  // Part 3 state (Signs MCQ)
  const [p3Ans, setP3Ans] = useState<Record<number, number>>({});
  const [p3Sub, setP3Sub] = useState(false);
  const [p3Ai, setP3Ai] = useState<AiGradingResult | null>(null);
  const [p3Load, setP3Load] = useState(false);
  const [p3Err, setP3Err] = useState<string | null>(null);
  const [p3Synced, setP3Synced] = useState(false);

  useEffect(() => {
    stopSpeech();
    setP1Ans({});
    setP1Sub(false);
    setP1Ai(null);
    setP1Err(null);
    setP1Synced(false);
    setP2Ans({});
    setP2Sub(false);
    setP2Ai(null);
    setP2Err(null);
    setP2Synced(false);
    setP3Ans({});
    setP3Sub(false);
    setP3Ai(null);
    setP3Err(null);
    setP3Synced(false);
  }, [unit.id]);

  // --- Submit Part 1 ---
  const part1 = unit.reading.part1Notice;
  const p1Items: GradingItemPayload[] = part1.questions.map((q, idx) => {
    const picked = p1Ans[idx];
    return {
      question: q.question,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
      isCorrect: picked === q.correctIndex,
      context: part1.text,
    };
  });
  const p1Score = p1Items.filter((i) => i.isCorrect).length;

  const submitPart1 = async () => {
    setP1Sub(true);
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Reading Part 1 (Notice)`,
      score: `${p1Score}/${part1.questions.length}`,
    });
    setP1Synced(true);
    onScoreRecorded?.();

    setP1Load(true);
    setP1Err(null);
    try {
      const res = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Reading Phần 1 (Đọc thông báo/quảng cáo)',
        items: p1Items,
      });
      setP1Ai(res);
    } catch (err) {
      setP1Err(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setP1Load(false);
    }
  };

  // --- Submit Part 2 ---
  const part2 = unit.reading.part2Passage;
  const p2Items: GradingItemPayload[] = part2.questions.map((q, idx) => {
    const picked = p2Ans[idx];
    return {
      question: q.statement,
      studentAnswer: picked === undefined ? 'Chưa chọn' : picked ? 'True (Đúng)' : 'False (Sai)',
      correctAnswer: q.isTrue ? 'True (Đúng)' : 'False (Sai)',
      isCorrect: picked === q.isTrue,
      context: part2.text,
    };
  });
  const p2Score = p2Items.filter((i) => i.isCorrect).length;

  const submitPart2 = async () => {
    setP2Sub(true);
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Reading Part 2 (True/False)`,
      score: `${p2Score}/${part2.questions.length}`,
    });
    setP2Synced(true);
    onScoreRecorded?.();

    setP2Load(true);
    setP2Err(null);
    try {
      const res = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Reading Phần 2 (Đọc đoạn văn True/False)',
        items: p2Items,
      });
      setP2Ai(res);
    } catch (err) {
      setP2Err(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setP2Load(false);
    }
  };

  // --- Submit Part 3 ---
  const part3 = unit.reading.part3Signs;
  const p3Items: GradingItemPayload[] = part3.map((s, idx) => {
    const picked = p3Ans[idx];
    return {
      question: `[Biển báo: ${s.signLabel}] ${s.question}`,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${s.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[s.correctIndex]}. ${s.options[s.correctIndex]}`,
      isCorrect: picked === s.correctIndex,
    };
  });
  const p3Score = p3Items.filter((i) => i.isCorrect).length;

  const submitPart3 = async () => {
    setP3Sub(true);
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Reading Part 3 (Signs)`,
      score: `${p3Score}/${part3.length}`,
    });
    setP3Synced(true);
    onScoreRecorded?.();

    setP3Load(true);
    setP3Err(null);
    try {
      const res = await gradeAndExplainWithAi({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        skill: 'Reading Phần 3 (Đọc biển báo cộng đồng)',
        items: p3Items,
      });
      setP3Ai(res);
    } catch (err) {
      setP3Err(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setP3Load(false);
    }
  };

  const wordCount = (text: string) => text.trim().split(/\s+/).length;

  return (
    <div className="space-y-6">
      {/* 3-Part Reading Switcher */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
        {[
          { id: 'part1' as const, label: 'Phần 1: Thông báo (~100 từ)' },
          { id: 'part2' as const, label: 'Phần 2: Đoạn văn True/False' },
          { id: 'part3' as const, label: 'Phần 3: Biển báo (Hình & Chữ)' },
          { id: 'ai' as const, label: 'Đề AI 4 câu', ai: true },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              stopSpeech();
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

      {/* PART 1: Public / Class Notice (~100 words) + 4 MCQ */}
      {tab === 'part1' && (
        <div className="space-y-5">
          <article className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-amber-200/80">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-amber-800">
                  {part1.noticeType} · {wordCount(part1.text)} từ
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">{part1.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(part1.text, { rate: 0.9 })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-semibold hover:bg-amber-50 cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                Nghe đọc thông báo
              </button>
            </div>
            <div className="mt-4 text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line font-medium">
              {part1.text}
            </div>
          </article>

          <div className="space-y-4">
            {part1.questions.map((q, qIdx) => {
              const selected = p1Ans[qIdx];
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
                      if (p1Sub) {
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
                          disabled={p1Sub}
                          onClick={() => setP1Ans((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>
                            <strong className="mr-1.5">{LETTERS[oIdx]}.</strong>
                            {opt}
                          </span>
                          {p1Sub && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {p1Sub && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!p1Sub ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(p1Ans).length < part1.questions.length}
                onClick={submitPart1}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp Phần 1 & nhờ AI chấm điểm
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={p1Score}
              total={part1.questions.length}
              items={p1Items}
              fallbackExplanations={part1.questions.map((q) => q.explanationVi)}
              aiResult={p1Ai}
              aiLoading={p1Load}
              aiError={p1Err}
              scoreSynced={p1Synced}
              onRetry={() => {
                setP1Ans({});
                setP1Sub(false);
                setP1Ai(null);
                setP1Err(null);
                setP1Synced(false);
              }}
            />
          )}
        </div>
      )}

      {/* PART 2: 200-250 word Passage + 4 True/False */}
      {tab === 'part2' && (
        <div className="space-y-5">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-sky-600 shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
                    Đoạn văn đọc hiểu · {wordCount(part2.text)} từ
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">{part2.title}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(part2.text, { rate: 0.9 })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-semibold hover:bg-sky-50 hover:text-sky-800 cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                Nghe đọc đoạn văn
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-800 leading-7 whitespace-pre-line">
              {part2.text}
            </div>
          </article>

          <div className="space-y-3.5">
            {part2.questions.map((q, qIdx) => {
              const selected = p2Ans[qIdx];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <p className="font-semibold text-slate-900 text-sm sm:text-base flex-1">
                    Câu {qIdx + 1}. {q.statement}
                  </p>
                  <div className="flex items-center gap-2.5 shrink-0">
                    {[
                      { val: true, label: 'True (Đúng)' },
                      { val: false, label: 'False (Sai)' },
                    ].map((choice) => {
                      const isPicked = selected === choice.val;
                      const isRight = choice.val === q.isTrue;
                      let cls = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-sky-50';
                      if (p2Sub) {
                        if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                        else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900 font-bold';
                        else cls = 'border-slate-200 bg-white text-slate-400';
                      } else if (isPicked) {
                        cls = 'border-sky-600 bg-sky-600 text-white font-semibold';
                      }

                      return (
                        <button
                          key={String(choice.val)}
                          type="button"
                          disabled={p2Sub}
                          onClick={() => setP2Ans((prev) => ({ ...prev, [qIdx]: choice.val }))}
                          className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm transition inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-default whitespace-nowrap ${cls}`}
                        >
                          {choice.label}
                          {p2Sub && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                          {p2Sub && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!p2Sub ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(p2Ans).length < part2.questions.length}
                onClick={submitPart2}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp Phần 2 & nhờ AI chấm điểm
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={p2Score}
              total={part2.questions.length}
              items={p2Items}
              fallbackExplanations={part2.questions.map((q) => q.explanationVi)}
              aiResult={p2Ai}
              aiLoading={p2Load}
              aiError={p2Err}
              scoreSynced={p2Synced}
              onRetry={() => {
                setP2Ans({});
                setP2Sub(false);
                setP2Ai(null);
                setP2Err(null);
                setP2Synced(false);
              }}
            />
          )}
        </div>
      )}

      {/* PART 3: Community Signs (Image + Text) + 4 MCQ */}
      {tab === 'part3' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-sky-900">
            Quan sát kỹ <strong>hình ảnh và chữ trên từng biển báo cộng đồng</strong> rồi chọn đáp án A, B, C hoặc D giải thích đúng ý nghĩa của biển báo.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {part3.map((sign, sIdx) => {
              const selected = p3Ans[sIdx];
              return (
                <div key={sign.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Biển báo {sIdx + 1} / {part3.length}</span>
                    <span>Đọc hiểu hình ảnh & chữ</span>
                  </div>

                  <CommunitySign signKey={sign.signKey} />

                  <p className="font-semibold text-slate-900 text-sm sm:text-base">{sign.question}</p>

                  <div className="space-y-2">
                    {sign.options.map((opt, oIdx) => {
                      const isPicked = selected === oIdx;
                      const isRight = oIdx === sign.correctIndex;
                      let cls = 'border-slate-200 bg-slate-50/50 text-slate-800 hover:border-sky-400 hover:bg-sky-50';
                      if (p3Sub) {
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
                          disabled={p3Sub}
                          onClick={() => setP3Ans((prev) => ({ ...prev, [sIdx]: oIdx }))}
                          className={`min-h-[44px] w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>
                            <strong className="mr-1.5">{LETTERS[oIdx]}.</strong>
                            {opt}
                          </span>
                          {p3Sub && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {p3Sub && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!p3Sub ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={Object.keys(p3Ans).length < part3.length}
                onClick={submitPart3}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp Phần 3 & nhờ AI chấm điểm
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={p3Score}
              total={part3.length}
              items={p3Items}
              fallbackExplanations={part3.map((s) => s.explanationVi)}
              aiResult={p3Ai}
              aiLoading={p3Load}
              aiError={p3Err}
              scoreSynced={p3Synced}
              onRetry={() => {
                setP3Ans({});
                setP3Sub(false);
                setP3Ai(null);
                setP3Err(null);
                setP3Synced(false);
              }}
            />
          )}
        </div>
      )}

      {tab === 'ai' && (
        <AiQuizPanel
          student={student}
          unit={unit}
          skillId="reading"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
