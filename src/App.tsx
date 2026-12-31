import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  FileText,
  GraduationCap,
  Headphones,
  Layers,
  LogOut,
  MessageSquare,
  PenLine,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { ScoreRecord, SkillId, StudentProfile, UnitId } from './types';
import { getSkillMeta, getUnitById, SKILLS, UNITS } from './data/curriculum';
import { getLocalScoreHistory } from './utils/scoreReporter';
import { stopSpeech } from './utils/speech';
import { StartScreen } from './components/StartScreen';
import { AiQuizPanel } from './components/AiQuizPanel';
import { VocabularyView } from './components/skills/VocabularyView';
import { PronunciationView } from './components/skills/PronunciationView';
import { FlashcardView } from './components/skills/FlashcardView';
import { ReadingView } from './components/skills/ReadingView';
import { ListeningView } from './components/skills/ListeningView';
import { SpeakingView } from './components/skills/SpeakingView';
import { GrammarView } from './components/skills/GrammarView';
import { WritingView } from './components/skills/WritingView';

const PROFILE_STORAGE_KEY = 'gs6_student_profile_v1';

const SKILL_ICONS: Record<SkillId, React.ReactNode> = {
  vocabulary: <BookOpen className="w-4 h-4 shrink-0" />,
  pronunciation: <Volume2 className="w-4 h-4 shrink-0" />,
  flashcard: <Layers className="w-4 h-4 shrink-0" />,
  reading: <FileText className="w-4 h-4 shrink-0" />,
  listening: <Headphones className="w-4 h-4 shrink-0" />,
  speaking: <MessageSquare className="w-4 h-4 shrink-0" />,
  grammar: <BookMarked className="w-4 h-4 shrink-0" />,
  writing: <PenLine className="w-4 h-4 shrink-0" />,
};

export default function App() {
  const [savedProfile, setSavedProfile] = useState<StudentProfile | null>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StudentProfile) : null;
    } catch {
      return null;
    }
  });

  const [started, setStarted] = useState(false);
  const [activeUnitId, setActiveUnitId] = useState<UnitId>(1);
  const [activeSkill, setActiveSkill] = useState<SkillId>('vocabulary');
  const [showAiDrawer, setShowAiDrawer] = useState(false);
  const [history, setHistory] = useState<ScoreRecord[]>(() => getLocalScoreHistory());

  useEffect(() => {
    stopSpeech();
  }, [activeUnitId, activeSkill, started]);

  const refreshHistory = () => {
    setHistory(getLocalScoreHistory());
  };

  const handleStart = (profile: StudentProfile, unitId: UnitId, skillId: SkillId) => {
    setSavedProfile(profile);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
    setActiveUnitId(unitId);
    setActiveSkill(skillId);
    setStarted(true);
    setShowAiDrawer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!started || !savedProfile) {
    return (
      <StartScreen
        initialProfile={savedProfile}
        initialUnit={activeUnitId}
        initialSkill={activeSkill}
        history={history}
        onStart={handleStart}
      />
    );
  }

  const unit = getUnitById(activeUnitId);
  const skillMeta = getSkillMeta(activeSkill);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              setStarted(false);
            }}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
              Global Success 6
            </span>
          </button>

          {/* Center: Student identity */}
          <div className="hidden md:flex items-center gap-2 text-sm text-slate-600 truncate">
            <span className="font-semibold text-slate-900 truncate">{savedProfile.studentName}</span>
            <span className="text-slate-300">·</span>
            <span className="whitespace-nowrap">Lớp {savedProfile.studentClass}</span>
          </div>

          {/* Right: Primary Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowAiDrawer((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                showAiDrawer
                  ? 'bg-slate-900 text-white'
                  : 'bg-sky-600 text-white hover:bg-sky-700'
              }`}
            >
              {showAiDrawer ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              <span>{showAiDrawer ? 'Đóng đề AI' : 'Đề AI 4 câu'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setStarted(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition whitespace-nowrap shrink-0 cursor-pointer"
              title="Quay lại màn hình chọn thông tin"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Đổi thông tin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Compact Mobile Student Strip */}
      <div className="md:hidden bg-sky-50/70 border-b border-slate-200 px-4 py-2 text-xs text-slate-700 flex items-center justify-between">
        <span>
          Học sinh: <strong className="text-slate-900">{savedProfile.studentName}</strong>
        </span>
        <span className="font-semibold text-sky-800">Lớp {savedProfile.studentClass}</span>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Unit Switcher Strip */}
        <section aria-label="Chọn Unit" className="space-y-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {UNITS.map((u) => {
              const active = u.id === activeUnitId;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setActiveUnitId(u.id);
                    setShowAiDrawer(false);
                  }}
                  className={`min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/60'
                  }`}
                >
                  {u.shortTitle}: {u.title}
                </button>
              );
            })}
          </div>

          {/* Skill Navigation Tabs */}
          <nav aria-label="Chọn Kỹ năng" className="flex items-center gap-2 overflow-x-auto pb-1">
            {SKILLS.map((sk) => {
              const active = !showAiDrawer && sk.id === activeSkill;
              return (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => {
                    setActiveSkill(sk.id);
                    setShowAiDrawer(false);
                  }}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50'
                  }`}
                >
                  {SKILL_ICONS[sk.id]}
                  <span>{sk.label}</span>
                </button>
              );
            })}
          </nav>
        </section>

        {/* Active Unit & Skill Context Heading */}
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
              {unit.shortTitle} · {unit.viTitle} · {showAiDrawer ? 'Đề luyện tập AI' : skillMeta.viLabel}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              {showAiDrawer
                ? `Bộ 4 câu trắc nghiệm AI — ${unit.title}`
                : `${skillMeta.label}: ${unit.title}`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{unit.summary}</p>
          </div>
          <div className="text-xs text-slate-500 sm:text-right shrink-0">
            <p className="font-semibold text-slate-800">{unit.vocab.length} từ vựng chuẩn SGK</p>
            <p className="mt-0.5">Lớp {savedProfile.studentClass}</p>
          </div>
        </div>

        {/* Active View Content */}
        {showAiDrawer ? (
          <AiQuizPanel
            student={savedProfile}
            unit={unit}
            skillId={activeSkill}
            onScoreRecorded={refreshHistory}
          />
        ) : (
          <div>
            {activeSkill === 'vocabulary' && (
              <VocabularyView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
            {activeSkill === 'pronunciation' && (
              <PronunciationView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
            {activeSkill === 'flashcard' && <FlashcardView unit={unit} />}
            {activeSkill === 'reading' && (
              <ReadingView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
            {activeSkill === 'listening' && (
              <ListeningView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
            {activeSkill === 'speaking' && (
              <SpeakingView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
            {activeSkill === 'grammar' && (
              <GrammarView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
            {activeSkill === 'writing' && (
              <WritingView
                student={savedProfile}
                unit={unit}
                onScoreRecorded={refreshHistory}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
