import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  History,
  Layers,
  User,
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
      setNameError('Em hãy nhập Họ và tên trước khi bắt đầu làm bài nhé.');
      return;
    }
    setNameError('');
    onStart({ studentName: cleaned, studentClass }, selectedUnit, selectedSkill);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Minimal Header */}
      <header className="w-full border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
              Global Success 6
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
            Vào học tự do · Không cần đăng nhập
          </span>
        </div>
      </header>

      {/* Compact Centered Entry Card */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-10">
        <div className="w-full max-w-lg space-y-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-7 space-y-5"
          >
            <div className="text-center space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Thông tin học sinh
              </h1>
              <p className="text-sm text-slate-600">
                Nhập tên, chọn lớp và chủ đề để bắt đầu làm bài ngay.
              </p>
            </div>

            {/* Họ và tên */}
            <div className="space-y-1.5">
              <label
                htmlFor="student-name"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <User className="w-4 h-4 text-sky-600" />
                Họ và tên <span className="text-rose-500">*</span>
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
                className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-sm sm:text-base text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none transition ${
                  nameError
                    ? 'border-rose-400 focus:border-rose-500'
                    : 'border-slate-300 focus:border-sky-600'
                }`}
              />
              {nameError && <p className="text-xs font-medium text-rose-600">{nameError}</p>}
            </div>

            {/* Lớp */}
            <div className="space-y-1.5">
              <span className="block text-sm font-semibold text-slate-800">
                Lớp <span className="text-rose-500">*</span>
              </span>
              <div className="grid grid-cols-7 gap-1.5">
                {CLASSES.map((cls) => {
                  const active = studentClass === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setStudentClass(cls)}
                      className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold tabular-nums transition cursor-pointer ${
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

            {/* Chọn Unit */}
            <div className="space-y-1.5">
              <label
                htmlFor="select-unit"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <BookOpen className="w-4 h-4 text-sky-600" />
                Unit (Global Success 6 — HK1)
              </label>
              <select
                id="select-unit"
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(Number(e.target.value) as UnitId)}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-sky-600 focus:outline-none text-sm sm:text-base font-medium text-slate-900 cursor-pointer"
              >
                {UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.shortTitle}: {u.title} ({u.viTitle})
                  </option>
                ))}
              </select>
            </div>

            {/* Chọn Chủ đề / Kỹ năng */}
            <div className="space-y-1.5">
              <label
                htmlFor="select-skill"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <Layers className="w-4 h-4 text-emerald-600" />
                Chủ đề / Kỹ năng
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SKILLS.map((sk) => {
                  const active = selectedSkill === sk.id;
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={() => setSelectedSkill(sk.id)}
                      className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-center transition cursor-pointer ${
                        active
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                          : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50/60'
                      }`}
                    >
                      <span className="block text-xs sm:text-sm font-bold leading-tight">
                        {sk.label}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? 'text-emerald-100' : 'text-slate-500'
                        }`}
                      >
                        {sk.viLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-600 text-white text-base font-bold hover:bg-sky-700 active:scale-[0.99] transition cursor-pointer shadow-xs"
            >
              Bắt đầu làm bài
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Compact local history if present */}
          {history.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                <History className="w-3.5 h-3.5 text-sky-600" />
                Kết quả gần đây
              </div>
              <div className="divide-y divide-slate-100">
                {history.slice(0, 4).map((rec) => (
                  <div
                    key={rec.id}
                    className="py-2 flex items-center justify-between gap-2 text-xs sm:text-sm"
                  >
                    <span className="text-slate-700 truncate">
                      <strong className="text-slate-900">{rec.studentName}</strong> ({rec.studentClass}) · {rec.topic}
                    </span>
                    <span className="font-bold text-emerald-700 tabular-nums shrink-0">
                      {rec.score}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};
