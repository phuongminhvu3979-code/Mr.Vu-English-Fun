export type ClassName = '6.1' | '6.2' | '6.3' | '6.4' | '6.5' | '6.6' | '6.7';

export type UnitId = 1 | 2 | 3 | 4 | 5 | 6;

export type SkillId =
  | 'vocabulary'
  | 'pronunciation'
  | 'flashcard'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'grammar'
  | 'writing';

export interface StudentProfile {
  studentName: string;
  studentClass: ClassName;
}

export interface VocabItem {
  id: string;
  word: string;
  ipa: string;
  pos: string;
  meaning: string;
  example: string;
  exampleVi: string;
  category: string;
  visualKey: string;
}

export interface PhonicsSound {
  symbol: string;
  title: string;
  howTo: string;
  examples: Array<{ word: string; ipa: string; meaning: string }>;
}

export interface McqQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export interface TrueFalseQuestion {
  id: string;
  statement: string;
  isTrue: boolean;
  explanationVi: string;
}

export interface ReadingNoticePart {
  title: string;
  noticeType: string;
  text: string;
  questions: McqQuestion[];
}

export interface ReadingPassagePart {
  title: string;
  text: string;
  questions: TrueFalseQuestion[];
}

export interface ReadingSignItem {
  id: string;
  signKey: string;
  signLabel: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export interface ListeningExerciseTF {
  title: string;
  introVi: string;
  audioScript: string;
  questions: TrueFalseQuestion[];
}

export interface ListeningExerciseMCQ {
  title: string;
  introVi: string;
  audioScript: string;
  questions: McqQuestion[];
}

export interface DialogueOrderQuestion {
  id: string;
  contextVi: string;
  lines: Array<{ label: string; speaker: string; text: string }>;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export interface SpeakingPromptCard {
  id: string;
  question: string;
  frame: string;
  hints: string[];
  sampleAnswer: string;
  sampleVi: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  subtitleVi: string;
  formulaRows: Array<{ label: string; formula: string; example: string; exampleVi: string }>;
  notes: string[];
  tips: string[];
}

export interface WritingOrderQuestion {
  id: string;
  typeLabel: string;
  greeting?: string;
  closing?: string;
  sentences: Array<{ label: string; text: string }>;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export interface UnitData {
  id: UnitId;
  shortTitle: string;
  title: string;
  viTitle: string;
  themeColor: string;
  summary: string;
  vocab: VocabItem[];
  phonics: PhonicsSound[];
  phonicsQuiz: McqQuestion[];
  reading: {
    part1Notice: ReadingNoticePart;
    part2Passage: ReadingPassagePart;
    part3Signs: ReadingSignItem[];
  };
  listening: {
    exercise1TF: ListeningExerciseTF;
    exercise2MCQ: ListeningExerciseMCQ;
  };
  speaking: {
    sceneKey: string;
    sceneTitle: string;
    dialogueQuestions: DialogueOrderQuestion[];
    promptCards: SpeakingPromptCard[];
  };
  grammar: {
    points: GrammarPoint[];
    quickQuiz: McqQuestion[];
  };
  writing: {
    questions: WritingOrderQuestion[];
  };
}

export interface GradingItemPayload {
  question: string;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  context?: string;
}

export interface AiGradingResult {
  encouragement: string;
  overallSummary: string;
  explanations: Array<{
    questionNumber: number;
    isCorrect: boolean;
    explanationVi: string;
  }>;
}

export interface AiGeneratedQuiz {
  quizTitle: string;
  passage?: string;
  questions: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanationVi: string;
  }>;
}

export interface AiSpeakingFeedback {
  scoreOutOf10: number;
  encouragement: string;
  feedbackVi: string;
  improvedSentence: string;
}

export interface ScoreRecord {
  id: string;
  studentName: string;
  studentClass: ClassName;
  topic: string;
  score: string;
  timestamp: string;
}
