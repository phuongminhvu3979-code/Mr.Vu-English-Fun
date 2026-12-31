import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Shuffle, Volume2 } from 'lucide-react';
import type { UnitData, VocabItem } from '../../types';
import { VocabIllustration } from '../VocabIllustration';
import { speakEnglish } from '../../utils/speech';

interface FlashcardViewProps {
  unit: UnitData;
}

export const FlashcardView: React.FC<FlashcardViewProps> = ({ unit }) => {
  const [cards, setCards] = useState<VocabItem[]>(unit.vocab);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);

  useEffect(() => {
    setCards(unit.vocab);
    setIndex(0);
    setFlipped(false);
  }, [unit]);

  const current = cards[index] ?? unit.vocab[0];

  useEffect(() => {
    if (autoSpeak && current) {
      speakEnglish(current.word);
    }
  }, [index, autoSpeak, current]);

  const goPrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  const handleShuffle = () => {
    const copy = [...cards];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCards(copy);
    setIndex(0);
    setFlipped(false);
  };

  if (!current) return null;

  return (
    <div className="space-y-6">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-600 tabular-nums">
          Thẻ <strong className="text-slate-900">{index + 1}</strong> / {cards.length} · Chủ đề:{' '}
          <strong className="text-slate-800">{current.category}</strong>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoSpeak((v) => !v)}
            className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
              autoSpeak
                ? 'border-sky-300 bg-sky-50 text-sky-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Tự động đọc tiếng Anh: {autoSpeak ? 'Bật' : 'Tắt'}
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Xáo trộn thẻ
          </button>
        </div>
      </div>

      {/* Main Flashcard Stage — Picture + English Audio simultaneously */}
      <div className="max-w-2xl mx-auto">
        <div className="flashcard-scene">
          <div
            className={`flashcard-inner relative w-full min-h-[380px] sm:min-h-[410px] ${
              flipped ? 'is-flipped' : ''
            }`}
          >
            {/* FRONT FACE: Illustration + Word + IPA + Audio */}
            <div className="flashcard-face absolute inset-0 rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Mặt trước — Hình ảnh & Phát âm</span>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-800 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Lật xem nghĩa
                </button>
              </div>

              <div
                onClick={() => setFlipped(true)}
                className="w-full flex flex-col items-center gap-4 my-2 cursor-pointer"
              >
                <VocabIllustration
                  visualKey={current.visualKey}
                  className="w-56 sm:w-64 aspect-[4/3] shadow-xs"
                />
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">{current.word}</h3>
                  <p className="font-ipa text-sm sm:text-base text-sky-700 mt-1">
                    {current.ipa} · <span className="font-sans text-slate-500">{current.pos}</span>
                  </p>
                </div>
              </div>

              <div className="w-full flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakEnglish(current.word);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 active:scale-[0.98] transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Nghe phát âm tiếng Anh
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-semibold hover:bg-slate-100 transition cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" />
                  Xem nghĩa tiếng Việt
                </button>
              </div>
            </div>

            {/* BACK FACE: Meaning + Example + Audio */}
            <div className="flashcard-face flashcard-back absolute inset-0 rounded-3xl border border-sky-200 bg-sky-50/70 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-xs font-semibold text-sky-800">
                <span>Mặt sau — Nghĩa & Ví dụ</span>
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Quay lại tranh
                </button>
              </div>

              <div
                onClick={() => setFlipped(false)}
                className="w-full max-w-lg space-y-4 my-2 cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-sky-700">{current.word} · {current.ipa}</p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                    {current.meaning}
                  </h3>
                </div>

                <div className="rounded-2xl bg-white border border-sky-200 p-4 text-left space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Câu ví dụ</p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900">{current.example}</p>
                  <p className="text-sm text-slate-600">{current.exampleVi}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakEnglish(current.example);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Nghe câu ví dụ
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-200 bg-white text-sky-900 text-sm font-semibold hover:bg-sky-50 transition cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" />
                  Lật lại mặt trước
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Thẻ trước
          </button>

          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-600 transition-all duration-300"
              style={{ width: `${((index + 1) / cards.length) * 100}%` }}
            />
          </div>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition cursor-pointer"
          >
            Thẻ tiếp theo
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Word Index Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-3">
          Chọn nhanh từ trong Unit {unit.id} ({cards.length} thẻ)
        </p>
        <div className="flex flex-wrap gap-2">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setFlipped(false);
                setIndex(idx);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                idx === index
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50'
              }`}
            >
              {c.word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
