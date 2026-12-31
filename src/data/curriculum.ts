import type { ClassName, SkillId, UnitData, UnitId } from '../types';
import {
  UNIT1_PHONICS,
  UNIT1_PHONICS_QUIZ,
  UNIT1_VOCAB,
  UNIT2_PHONICS,
  UNIT2_PHONICS_QUIZ,
  UNIT2_VOCAB,
  UNIT3_PHONICS,
  UNIT3_PHONICS_QUIZ,
  UNIT3_VOCAB,
} from './vocabUnits1to3';
import {
  UNIT4_PHONICS,
  UNIT4_PHONICS_QUIZ,
  UNIT4_VOCAB,
  UNIT5_PHONICS,
  UNIT5_PHONICS_QUIZ,
  UNIT5_VOCAB,
  UNIT6_PHONICS,
  UNIT6_PHONICS_QUIZ,
  UNIT6_VOCAB,
} from './vocabUnits4to6';
import { UNIT1_SKILLS, UNIT2_SKILLS, UNIT3_SKILLS } from './skillsUnits1to3';
import { UNIT4_SKILLS, UNIT5_SKILLS, UNIT6_SKILLS } from './skillsUnits4to6';

export const CLASSES: ClassName[] = ['6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7'];

export interface SkillMeta {
  id: SkillId;
  label: string;
  viLabel: string;
  shortDesc: string;
}

export const SKILLS: SkillMeta[] = [
  {
    id: 'vocabulary',
    label: 'Vocabulary',
    viLabel: 'Từ vựng',
    shortDesc: 'Nhìn tranh chọn từ đúng (4 đáp án) & kho từ vựng đầy đủ',
  },
  {
    id: 'pronunciation',
    label: 'Pronunciation',
    viLabel: 'Phát âm',
    shortDesc: 'Phiên âm IPA, nghĩa Việt, âm thanh chuẩn & câu ví dụ',
  },
  {
    id: 'flashcard',
    label: 'Flashcard',
    viLabel: 'Thẻ học từ',
    shortDesc: 'Thẻ lật có hình minh họa & đọc tiếng Anh tức thì',
  },
  {
    id: 'reading',
    label: 'Reading',
    viLabel: 'Đọc hiểu',
    shortDesc: '3 phần: Thông báo, Đoạn văn True/False & Biển báo',
  },
  {
    id: 'listening',
    label: 'Listening',
    viLabel: 'Nghe hiểu',
    shortDesc: '2 bài nghe tiếng Anh: Đúng/Sai & Trắc nghiệm A–D',
  },
  {
    id: 'speaking',
    label: 'Speaking',
    viLabel: 'Luyện nói',
    shortDesc: 'Sắp xếp hội thoại & Luyện nói theo tranh gợi ý',
  },
  {
    id: 'grammar',
    label: 'Grammar',
    viLabel: 'Ngữ pháp',
    shortDesc: 'Tóm tắt công thức trọng tâm, ví dụ & bài tập nhanh',
  },
  {
    id: 'writing',
    label: 'Writing',
    viLabel: 'Luyện viết',
    shortDesc: 'Sắp xếp 4 câu thành đoạn văn / lá thư hoàn chỉnh',
  },
];

export const UNITS: UnitData[] = [
  {
    id: 1,
    shortTitle: 'Unit 1',
    title: 'My New School',
    viTitle: 'Ngôi trường mới của em',
    themeColor: 'sky',
    summary: 'Đồ dùng học tập, môn học, hoạt động trường học · Hiện tại đơn & Trạng từ tần suất',
    vocab: UNIT1_VOCAB,
    phonics: UNIT1_PHONICS,
    phonicsQuiz: UNIT1_PHONICS_QUIZ,
    ...UNIT1_SKILLS,
  },
  {
    id: 2,
    shortTitle: 'Unit 2',
    title: 'My House',
    viTitle: 'Ngôi nhà của em',
    themeColor: 'emerald',
    summary: 'Các loại nhà, phòng ốc & nội thất · Sở hữu cách (’s) & Giới từ chỉ vị trí',
    vocab: UNIT2_VOCAB,
    phonics: UNIT2_PHONICS,
    phonicsQuiz: UNIT2_PHONICS_QUIZ,
    ...UNIT2_SKILLS,
  },
  {
    id: 3,
    shortTitle: 'Unit 3',
    title: 'My Friends',
    viTitle: 'Những người bạn của em',
    themeColor: 'amber',
    summary: 'Ngoại hình, bộ phận cơ thể & tính cách · Thì Hiện tại tiếp diễn',
    vocab: UNIT3_VOCAB,
    phonics: UNIT3_PHONICS,
    phonicsQuiz: UNIT3_PHONICS_QUIZ,
    ...UNIT3_SKILLS,
  },
  {
    id: 4,
    shortTitle: 'Unit 4',
    title: 'My Neighbourhood',
    viTitle: 'Khu phố nơi em sống',
    themeColor: 'indigo',
    summary: 'Địa điểm khu phố & chỉ đường · Tính từ so sánh hơn',
    vocab: UNIT4_VOCAB,
    phonics: UNIT4_PHONICS,
    phonicsQuiz: UNIT4_PHONICS_QUIZ,
    ...UNIT4_SKILLS,
  },
  {
    id: 5,
    shortTitle: 'Unit 5',
    title: 'Natural Wonders of Viet Nam',
    viTitle: 'Kỳ quan thiên nhiên Việt Nam',
    themeColor: 'teal',
    summary: 'Danh lam thắng cảnh & đồ du lịch · Danh từ đếm được/không đếm được & must/mustn’t',
    vocab: UNIT5_VOCAB,
    phonics: UNIT5_PHONICS,
    phonicsQuiz: UNIT5_PHONICS_QUIZ,
    ...UNIT5_SKILLS,
  },
  {
    id: 6,
    shortTitle: 'Unit 6',
    title: 'Our Tet Holiday',
    viTitle: 'Ngày Tết của chúng em',
    themeColor: 'rose',
    summary: 'Hoạt động, phong tục & lời chúc ngày Tết · should/shouldn’t & some/any',
    vocab: UNIT6_VOCAB,
    phonics: UNIT6_PHONICS,
    phonicsQuiz: UNIT6_PHONICS_QUIZ,
    ...UNIT6_SKILLS,
  },
];

export function getUnitById(id: UnitId): UnitData {
  return UNITS.find((u) => u.id === id) ?? UNITS[0];
}

export function getSkillMeta(id: SkillId): SkillMeta {
  return SKILLS.find((s) => s.id === id) ?? SKILLS[0];
}
