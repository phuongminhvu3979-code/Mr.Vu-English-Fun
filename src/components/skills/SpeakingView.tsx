import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CloudCheck,
  Loader2,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AiGradingResult,
  AiSpeakingFeedback,
  GradingItemPayload,
  StudentProfile,
  UnitData,
} from '../../types';
import { SpeakingSceneIllustration } from '../VocabIllustration';
import { speakEnglish } from '../../utils/speech';
import { getAiSpeakingFeedback, gradeAndExplainWithAi } from '../../utils/aiClient';
import { reportScore } from '../../utils/scoreReporter';
import { AiFeedbackPanel } from '../AiFeedbackPanel';
import { AiQuizPanel } from '../AiQuizPanel';

interface SpeakingViewProps {
  student: StudentProfile;
  unit: UnitData;
  onScoreRecorded?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export const SpeakingView: React.FC<SpeakingViewProps> = ({ student, unit, onScoreRecorded }) => {
  const [tab, setTab] = useState<'dialogue' | 'picture' | 'ai'>('dialogue');

  // Part 1: Shuffled Dialogue Ordering
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<AiGradingResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [scoreSynced, setScoreSynced] = useState(false);

  // Part 2: Picture-based Speaking Practice
  const [selectedCardIdx, setSelectedCardIdx] = useState(0);
  const [spokenText, setSpokenText] = useState('');
  const [recording, setRecording] = useState(false);
  const [speakFeedback, setSpeakFeedback] = useState<AiSpeakingFeedback | null>(null);
  const [speakLoading, setSpeakLoading] = useState(false);
  const [speakError, setSpeakError] = useState<string | null>(null);
  const [speakSynced, setSpeakSynced] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setAiResult(null);
    setAiError(null);
    setScoreSynced(false);
    setSelectedCardIdx(0);
    setSpokenText('');
    setSpeakFeedback(null);
    setSpeakError(null);
    setSpeakSynced(false);
  }, [unit.id]);

  const dialogues = unit.speaking.dialogueQuestions;
  const gradingItems: GradingItemPayload[] = dialogues.map((d, idx) => {
    const picked = answers[idx];
    return {
      question: d.contextVi,
      studentAnswer: picked !== undefined ? `${LETTERS[picked]}. ${d.options[picked]}` : 'Chưa chọn',
      correctAnswer: `${LETTERS[d.correctIndex]}. ${d.options[d.correctIndex]}`,
      isCorrect: picked === d.correctIndex,
      context: d.lines.map((l) => `${l.label}. ${l.speaker}: ${l.text}`).join('\n'),
    };
  });
  const score = gradingItems.filter((i) => i.isCorrect).length;

  const handleSubmitDialogues = async () => {
    setSubmitted(true);
    reportScore({
      studentName: student.studentName,
      studentClass: student.studentClass,
      topic: `Unit ${unit.id} - Speaking (Dialogue Order)`,
      score: `${score}/${dialogues.length}`,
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
        skill: 'Speaking (Sắp xếp đoạn hội thoại đúng thứ tự)',
        items: gradingItems,
      });
      setAiResult(res);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi kết nối AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const activeCard = unit.speaking.promptCards[selectedCardIdx] ?? unit.speaking.promptCards[0];

  const handleToggleMic = () => {
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }

    const SpeechRecCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance; webkitSpeechRecognition?: new () => SpeechRecognitionInstance }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance }).webkitSpeechRecognition;

    if (!SpeechRecCtor) {
      setSpeakError('Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Em hãy gõ câu trả lời tiếng Anh vào ô bên dưới nhé!');
      return;
    }

    setSpeakError(null);
    const rec = new SpeechRecCtor();
    rec.lang = 'en-US';
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? '';
      if (transcript) {
        setSpokenText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = () => {
      setRecording(false);
      setSpeakError('Không thu được giọng nói. Em hãy kiểm tra quyền micro hoặc nhập câu trả lời bằng bàn phím.');
    };
    rec.onend = () => setRecording(false);
    recognitionRef.current = rec;
    setRecording(true);
    rec.start();
  };

  const handleCheckSpeaking = async () => {
    if (!spokenText.trim()) return;
    setSpeakLoading(true);
    setSpeakError(null);
    setSpeakFeedback(null);
    setSpeakSynced(false);

    try {
      const fb = await getAiSpeakingFeedback({
        studentName: student.studentName,
        studentClass: student.studentClass,
        unitTitle: `Unit ${unit.id}: ${unit.title}`,
        promptQuestion: activeCard.question,
        studentResponse: spokenText.trim(),
      });
      setSpeakFeedback(fb);

      reportScore({
        studentName: student.studentName,
        studentClass: student.studentClass,
        topic: `Unit ${unit.id} - Speaking Practice`,
        score: `${fb.scoreOutOf10}/10`,
      });
      setSpeakSynced(true);
      onScoreRecorded?.();
    } catch (err) {
      setSpeakError(err instanceof Error ? err.message : 'Không thể chấm bài nói lúc này.');
    } finally {
      setSpeakLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
        {[
          { id: 'dialogue' as const, label: 'Phần 1: Sắp xếp hội thoại (4 câu)' },
          { id: 'picture' as const, label: 'Phần 2: Nói theo tranh & Gợi ý' },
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

      {/* PART 1: Shuffled Dialogues */}
      {tab === 'dialogue' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-sky-900">
            Đọc các câu thoại bị xáo trộn (a, b, c, d) và chọn thứ tự hội thoại đúng nhất (A, B, C hoặc D). Em có thể bấm biểu tượng loa để nghe từng câu thoại!
          </div>

          <div className="space-y-4">
            {dialogues.map((d, dIdx) => {
              const selected = answers[dIdx];
              return (
                <div key={d.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  <p className="font-bold text-slate-900 text-sm sm:text-base">
                    Câu {dIdx + 1}. {d.contextVi}
                  </p>

                  <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-200 p-4">
                    {d.lines.map((line) => (
                      <div key={line.label} className="flex items-start justify-between gap-3 text-sm">
                        <p className="text-slate-800 leading-relaxed">
                          <span className="inline-block w-5 font-bold text-sky-700">{line.label}.</span>
                          <strong className="text-slate-900 mr-1.5">{line.speaker}:</strong>
                          {line.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => speakEnglish(line.text)}
                          aria-label={`Nghe câu ${line.label}`}
                          className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-sky-700 hover:bg-sky-50 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {d.options.map((opt, oIdx) => {
                      const isPicked = selected === oIdx;
                      const isRight = oIdx === d.correctIndex;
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
                          onClick={() => setAnswers((prev) => ({ ...prev, [dIdx]: oIdx }))}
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
                disabled={Object.keys(answers).length < dialogues.length}
                onClick={handleSubmitDialogues}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Nộp bài sắp xếp hội thoại & chấm điểm AI
              </button>
            </div>
          ) : (
            <AiFeedbackPanel
              score={score}
              total={dialogues.length}
              items={gradingItems}
              fallbackExplanations={dialogues.map((d) => d.explanationVi)}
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

      {/* PART 2: Picture-based Speaking with Hints & AI Coach */}
      {tab === 'picture' && (
        <div className="space-y-6">
          <SpeakingSceneIllustration
            sceneKey={unit.speaking.sceneKey}
            sceneTitle={unit.speaking.sceneTitle}
          />

          {/* Prompt Card Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {unit.speaking.promptCards.map((card, idx) => {
              const active = idx === selectedCardIdx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setSelectedCardIdx(idx);
                    setSpokenText('');
                    setSpeakFeedback(null);
                    setSpeakError(null);
                    setSpeakSynced(false);
                  }}
                  className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                    active
                      ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600'
                      : 'border-slate-200 bg-white hover:border-sky-300'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
                    Gợi ý nói {idx + 1}
                  </p>
                  <p className="font-semibold text-slate-900 text-sm sm:text-base mt-1">
                    {card.question}
                  </p>
                  <p className="text-xs text-slate-600 mt-2">
                    Khung câu: <span className="font-medium text-slate-800">{card.frame}</span>
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Speaking Practice Studio */}
          {activeCard && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900">
                    {activeCard.question}
                  </h4>
                  <p className="text-sm text-sky-800 mt-1">
                    Mẫu câu gợi ý: <strong>{activeCard.frame}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(activeCard.sampleAnswer, { rate: 0.9 })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-semibold hover:bg-sky-50 hover:text-sky-800 cursor-pointer whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" />
                  Nghe câu mẫu
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-700">Từ khóa gợi ý:</span>
                {activeCard.hints.map((h, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    {h}
                  </span>
                ))}
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm">
                <p className="font-semibold text-slate-800">Câu mẫu tham khảo:</p>
                <p className="text-slate-900 mt-0.5">{activeCard.sampleAnswer}</p>
                <p className="text-slate-600 mt-0.5">{activeCard.sampleVi}</p>
              </div>

              <div className="space-y-2.5">
                <label className="block text-sm font-semibold text-slate-800">
                  Bài nói tiếng Anh của em (bấm Micro để nói hoặc gõ trực tiếp):
                </label>
                <textarea
                  rows={3}
                  value={spokenText}
                  onChange={(e) => setSpokenText(e.target.value)}
                  placeholder="Ví dụ: My school is bright and modern. My favourite subject is English..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleToggleMic}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      recording
                        ? 'border-rose-500 bg-rose-600 text-white'
                        : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {recording ? (
                      <>
                        <MicOff className="w-4 h-4" />
                        Đang ghi âm... (Bấm để dừng)
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4 text-sky-600" />
                        Nói bằng Micro (Tiếng Anh)
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={!spokenText.trim() || speakLoading}
                    onClick={handleCheckSpeaking}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    {speakLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        AI đang nhận xét...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Gửi AI chấm điểm & sửa lỗi nói
                      </>
                    )}
                  </button>
                </div>
              </div>

              {speakError && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>{speakError}</span>
                </div>
              )}

              {speakFeedback && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-base font-bold text-emerald-900 tabular-nums">
                      Điểm nói AI chấm: {speakFeedback.scoreOutOf10}/10
                    </span>
                    {speakSynced && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <CloudCheck className="w-4 h-4" />
                        Đã gửi điểm thống kê
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    {speakFeedback.encouragement}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">{speakFeedback.feedbackVi}</p>
                  <div className="rounded-xl bg-white border border-emerald-200 p-3.5 flex items-center justify-between gap-3">
                    <div className="text-sm">
                      <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 block">
                        Câu nói gợi ý tự nhiên hơn
                      </span>
                      <span className="font-semibold text-slate-900">
                        {speakFeedback.improvedSentence}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(speakFeedback.improvedSentence)}
                      className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label="Nghe câu gợi ý"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === 'ai' && (
        <AiQuizPanel
          student={student}
          unit={unit}
          skillId="speaking"
          onScoreRecorded={onScoreRecorded}
        />
      )}
    </div>
  );
};
