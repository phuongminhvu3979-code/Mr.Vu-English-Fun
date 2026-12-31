import React, { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  GraduationCap,
  Headphones,
  History,
  Layers,
  MessageSquare,
  PenLine,
  Sparkles,
  User,
  Volume2,
  FileText,
} from 'lucide-react';
import type { ClassName, ScoreRecord, SkillId, StudentProfile, UnitId } from '../types';
import { CLASSES, SKILLS, UNITS } from '../data/curriculum';

interface StartScreenProps {
  initialProfile: StudentProfile | null;
  initialUnit: UnitId;
  initialSkill: SkillId;
  history: ScoreRecord[];
  onStart: (profile: StudentProfile, unitId: UnitId, skillId: SkillId) => void;
}

const SKILL_ICONS: Record<SkillId, React.ReactNode> = {
  vocabulary: <BookOpen className="w-4 h-4" />,
  pronunciation: <Volume2 className="w-4 h-4" />,
  flashcard: <Layers className="w-4 h-4" />,
  reading: <FileText className="w-4 h-4" />,
  listening: <Headphones className="w-4 h-4" />,
  speaking: <MessageSquare className="w-4 h-4" />,
  grammar: <BookMarked className="w-4 h-4" />,
  writing: <PenLine className="w-4 h-4" />,
};

export const StartScreen: React.FC<StartScreenProps> = ({
  initialProfile,
  initialUnit,
  initialSkill,
  history,
  onStart,
}) => {
  const [studentName, setStudentName] = useState(initialProfile?.studentName ?? '');
  const [studentClass, setStudentClass] = useState<ClassName>(initialProfile?.studentClass ?? '6.1');
  const [selectedUnit, setSelectedUnit] = useState<UnitId>(initialUnit);
  const [selectedSkill, setSelectedSkill] = useState<SkillId>(initialSkill);
  const [nameError, setNameError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = studentName.trim();
    if (cleaned.length < 2) {
      setNameError('Em hãy nhập đầy đủ Họ và tên của mình trước khi bắt đầu nhé.');
      return;
    }
    setNameError('');
    onStart({ studentName: cleaned, studentClass }, selectedUnit, selectedSkill);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Clean Top Header */}
      <header className="w-full border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight text-slate-900 whitespace-nowrap">
              Global Success 6
            </span>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-500 whitespace-nowrap hidden sm:block">
            Tiếng Anh lớp 6 · Học kỳ 1 · CT GDPT 2018
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Friendly Welcome Hero */}
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            Học Tiếng Anh Lớp 6 tương tác cùng Gia sư AI
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Nhập họ tên, chọn lớp, Unit và kỹ năng muốn luyện tập. Mỗi bài hoàn thành đều được AI chấm điểm, giải thích lỗi sai dễ hiểu bằng tiếng Việt và tự động lưu kết quả học tập.
          </p>
        </div>

        {/* Setup Form Card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white shadow-xs p-5 sm:p-8 space-y-8"
        >
          {/* Step 1: Student Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label
                htmlFor="student-name"
                className="flex items-center gap-2 text-sm font-bold text-slate-800"
              >
                <User className="w-4 h-4 text-sky-600" />
                1. Họ và tên học sinh <span className="text-rose-500">*</span>
              </label>
              <input
                id="student-name"
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  if (nameError) setNameError('');
                }}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                autoComplete="name"
                className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-base text-slate-900 bg-slate-50/40 focus:bg-white focus:outline-none transition ${
                  nameError
                    ? 'border-rose-400 focus:border-rose-500'
                    : 'border-slate-300 focus:border-sky-600'
                }`}
              />
              {nameError && <p className="text-xs font-medium text-rose-600">{nameError}</p>}
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-bold text-slate-800">
                2. Chọn Lớp của em <span className="text-rose-500">*</span>
              </span>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {CLASSES.map((cls) => {
                  const active = studentClass === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setStudentClass(cls)}
                      className={`min-h-[48px] rounded-xl border text-sm font-bold tabular-nums transition cursor-pointer ${
                        active
                          ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                          : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-sky-400 hover:bg-sky-50'
                      }`}
                    >
                      {cls}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 2: Select Unit */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <span className="block text-sm font-bold text-slate-800">
              3. Chọn Unit (Chương trình Global Success 6 — Học kỳ 1)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {UNITS.map((u) => {
                const active = selectedUnit === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedUnit(u.id)}
                    className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                      active
                        ? 'border-sky-600 bg-sky-50/80 ring-1 ring-sky-600'
                        : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
                      {u.shortTitle} · {u.vocab.length} từ vựng
                    </p>
                    <p className="font-bold text-slate-900 text-base mt-0.5">{u.title}</p>
                    <p className="text-xs text-slate-600 mt-1">{u.viTitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Select Skill */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <span className="block text-sm font-bold text-slate-800">
              4. Chọn Kỹ năng / Chủ đề luyện tập
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SKILLS.map((sk) => {
                const active = selectedSkill === sk.id;
                return (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => setSelectedSkill(sk.id)}
                    className={`text-left rounded-2xl border p-3.5 transition cursor-pointer flex flex-col justify-between gap-2 ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/80 ring-1 ring-emerald-600'
                        : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          active ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {SKILL_ICONS[sk.id]}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-sm leading-tight truncate">
                          {sk.label}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{sk.viLabel}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug line-clamp-2">{sk.shortDesc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Hỗ trợ tạo 4 câu trắc nghiệm AI ngẫu nhiên & chấm giải thích tiếng Việt.</span>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-sky-600 text-white text-base font-bold hover:bg-sky-700 active:scale-[0.99] transition whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              Bắt đầu học ngay
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>

        {/* Recent Local Score History */}
        {history.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-3">
              <History className="w-4 h-4 text-sky-600" />
              Lịch sử làm bài gần đây trên máy này
            </div>
            <div className="divide-y divide-slate-100">
              {history.slice(0, 5).map((rec) => (
                <div
                  key={rec.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div className="text-slate-700">
                    <strong className="text-slate-900">{rec.studentName}</strong> · Lớp{' '}
                    {rec.studentClass} · {rec.topic}
                  </div>
                  <div className="font-bold text-emerald-700 tabular-nums">{rec.score}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
