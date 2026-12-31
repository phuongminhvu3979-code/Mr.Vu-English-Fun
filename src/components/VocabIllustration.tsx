import React from 'react';

interface VocabIllustrationProps {
  visualKey: string;
  category?: string;
  className?: string;
}

interface VisualStyle {
  bg1: string;
  bg2: string;
  accent: string;
  glyph: string;
  subGlyph?: string;
  cue?: string; // purely visual non-English symbol cue (e.g. "2+2", "A+", "30°", "→")
}

// Rich visual scenes for every vocabulary word — zero English answer text leaked!
const VISUAL_MAP: Record<string, VisualStyle> = {
  // Unit 1: My New School
  school: { bg1: '#E0F2FE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '🏫' },
  classroom: { bg1: '#E0F2FE', bg2: '#DBEAFE', accent: '#2563EB', glyph: '🪑', subGlyph: '🟩' },
  teacher: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '👩‍🏫' },
  student: { bg1: '#DBEAFE', bg2: '#BFDBFE', accent: '#2563EB', glyph: '🧑‍🎓' },
  classmate: { bg1: '#E0F2FE', bg2: '#C7D2FE', accent: '#4F46E5', glyph: '🧑‍🤝‍🧑' },
  boarding_school: { bg1: '#E0E7FF', bg2: '#C7D2FE', accent: '#4338CA', glyph: '🏫', subGlyph: '🛏️' },
  subject: { bg1: '#FCE7F3', bg2: '#FBCFE8', accent: '#DB2777', glyph: '📚', cue: '∑ · ♫ · 🌍' },
  art: { bg1: '#FCE7F3', bg2: '#FEF3C7', accent: '#EC4899', glyph: '🎨', subGlyph: '🖌️' },
  judo: { bg1: '#FEE2E2', bg2: '#FECACA', accent: '#DC2626', glyph: '🥋' },
  pe: { bg1: '#DCFCE7', bg2: '#BBF7D0', accent: '#16A34A', glyph: '⚽', subGlyph: '🏃' },
  schedule: { bg1: '#E0F2FE', bg2: '#CCFBF1', accent: '#0D9488', glyph: '🗓️', cue: 'Mon – Fri' },
  textbook: { bg1: '#DBEAFE', bg2: '#93C5FD', accent: '#1D4ED8', glyph: '📖' },
  notebook: { bg1: '#FEF9C3', bg2: '#FDE047', accent: '#CA8A04', glyph: '📓' },
  pen: { bg1: '#E0E7FF', bg2: '#C7D2FE', accent: '#4F46E5', glyph: '🖊️' },
  pencil: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '✏️' },
  rubber: { bg1: '#FCE7F3', bg2: '#FBCFE8', accent: '#DB2777', glyph: '🧽', cue: '▭' },
  ruler: { bg1: '#FEF3C7', bg2: '#FED7AA', accent: '#EA580C', glyph: '📏' },
  sharpener: { bg1: '#E0F2FE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '✏️', subGlyph: '⚙️' },
  pencil_case: { bg1: '#EDE9FE', bg2: '#DDD6FE', accent: '#7C3AED', glyph: '👝', subGlyph: '✏️' },
  compass: { bg1: '#E0F2FE', bg2: '#BFDBFE', accent: '#2563EB', glyph: '📐', subGlyph: '⭕' },
  calculator: { bg1: '#F1F5F9', bg2: '#CBD5E1', accent: '#334155', glyph: '🧮', cue: '1 2 3 +' },
  school_bag: { bg1: '#DBEAFE', bg2: '#BFDBFE', accent: '#1D4ED8', glyph: '🎒' },
  bicycle: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#059669', glyph: '🚲' },
  uniform: { bg1: '#E0F2FE', bg2: '#DBEAFE', accent: '#1E40AF', glyph: '👔', subGlyph: '🎽' },
  desk: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#B45309', glyph: '🪑', subGlyph: '💻' },
  blackboard: { bg1: '#DCFCE7', bg2: '#BBF7D0', accent: '#15803D', glyph: '🟩', cue: '2 + 3 = 5' },
  library: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#B45309', glyph: '📚', subGlyph: '🏛️' },
  playground: { bg1: '#DCFCE7', bg2: '#BAE6FD', accent: '#059669', glyph: '🛝', subGlyph: '⚽' },
  canteen: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#EA580C', glyph: '🍱', subGlyph: '🥛' },
  laboratory: { bg1: '#E0F2FE', bg2: '#CFFAFE', accent: '#0891B2', glyph: '🧪', subGlyph: '🔬' },
  greenhouse: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#16A34A', glyph: '🌿', subGlyph: '🏡' },
  swimming_pool: { bg1: '#CFFAFE', bg2: '#7DD3FC', accent: '#0284C7', glyph: '🏊', subGlyph: '🌊' },
  equipment: { bg1: '#F1F5F9', bg2: '#E2E8F0', accent: '#475569', glyph: '🧰', subGlyph: '🔬' },
  computer: { bg1: '#E0E7FF', bg2: '#BFDBFE', accent: '#2563EB', glyph: '💻' },
  homework: { bg1: '#FEF9C3', bg2: '#FDE68A', accent: '#B45309', glyph: '📝', subGlyph: '🏠' },
  creative: { bg1: '#FCE7F3', bg2: '#EDE9FE', accent: '#9333EA', glyph: '💡', subGlyph: '🎨' },
  excited: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '🤩', subGlyph: '✨' },
  smart: { bg1: '#DBEAFE', bg2: '#BFDBFE', accent: '#1D4ED8', glyph: '🧠', subGlyph: '⭐' },
  international: { bg1: '#E0F2FE', bg2: '#CCFBF1', accent: '#0284C7', glyph: '🌍', subGlyph: '🏳️' },
  pocket_money: { bg1: '#DCFCE7', bg2: '#FEF08A', accent: '#15803D', glyph: '🪙', subGlyph: '💵' },

  // Unit 2: My House
  house: { bg1: '#DCFCE7', bg2: '#BAE6FD', accent: '#059669', glyph: '🏠' },
  apartment: { bg1: '#E0F2FE', bg2: '#CBD5E1', accent: '#0284C7', glyph: '🏢' },
  townhouse: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '🏘️' },
  villa: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#047857', glyph: '🏡', subGlyph: '🌴' },
  stilt_house: { bg1: '#FEF3C7', bg2: '#DCFCE7', accent: '#92400E', glyph: '🛖', subGlyph: '⛰️' },
  country_house: { bg1: '#DCFCE7', bg2: '#FEF9C3', accent: '#16A34A', glyph: '🏡', subGlyph: '🌾' },
  living_room: { bg1: '#FFEDD5', bg2: '#FEF3C7', accent: '#EA580C', glyph: '🛋️', subGlyph: '📺' },
  bedroom: { bg1: '#EDE9FE', bg2: '#DBEAFE', accent: '#6D28D9', glyph: '🛏️', subGlyph: '🌙' },
  kitchen: { bg1: '#FEF3C7', bg2: '#FED7AA', accent: '#D97706', glyph: '🍳', subGlyph: '🫖' },
  bathroom: { bg1: '#CFFAFE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '🛁', subGlyph: '🚿' },
  dining_room: { bg1: '#FFEDD5', bg2: '#FDE68A', accent: '#C2410C', glyph: '🍽️', subGlyph: '🪑' },
  hall: { bg1: '#F1F5F9', bg2: '#E2E8F0', accent: '#475569', glyph: '🚪', subGlyph: '🖼️' },
  attic: { bg1: '#FEF3C7', bg2: '#E2E8F0', accent: '#92400E', glyph: '🔺', subGlyph: '📦' },
  balcony: { bg1: '#E0F2FE', bg2: '#DCFCE7', accent: '#0284C7', glyph: '🪴', subGlyph: '☀️' },
  garden: { bg1: '#DCFCE7', bg2: '#BBF7D0', accent: '#16A34A', glyph: '🌻', subGlyph: '🌳' },
  garage: { bg1: '#F1F5F9', bg2: '#CBD5E1', accent: '#334155', glyph: '🚗', subGlyph: '🏠' },
  sofa: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#EA580C', glyph: '🛋️' },
  bed: { bg1: '#EDE9FE', bg2: '#DDD6FE', accent: '#7C3AED', glyph: '🛏️' },
  wardrobe: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#92400E', glyph: '🚪', subGlyph: '👕' },
  chest_of_drawers: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#B45309', glyph: '🗄️' },
  bookshelf: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#B45309', glyph: '📚', subGlyph: '🪵' },
  fridge: { bg1: '#E0F2FE', bg2: '#CFFAFE', accent: '#0284C7', glyph: '🧊', subGlyph: '🥛' },
  dishwasher: { bg1: '#CFFAFE', bg2: '#BAE6FD', accent: '#0891B2', glyph: '🍽️', subGlyph: '🫧' },
  sink: { bg1: '#E0F2FE', bg2: '#CFFAFE', accent: '#0284C7', glyph: '🚰', subGlyph: '💧' },
  cooker: { bg1: '#FEE2E2', bg2: '#FFEDD5', accent: '#EA580C', glyph: '🔥', subGlyph: '🍲' },
  lamp: { bg1: '#FEF9C3', bg2: '#FDE047', accent: '#CA8A04', glyph: '💡', subGlyph: '🛋️' },
  television: { bg1: '#E0E7FF', bg2: '#CBD5E1', accent: '#334155', glyph: '📺' },
  air_conditioner: { bg1: '#E0F2FE', bg2: '#CFFAFE', accent: '#0284C7', glyph: '❄️', subGlyph: '💨' },
  clock: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '🕰️' },
  picture: { bg1: '#FCE7F3', bg2: '#E0F2FE', accent: '#DB2777', glyph: '🖼️' },
  mirror: { bg1: '#E0F2FE', bg2: '#F1F5F9', accent: '#0284C7', glyph: '🪞' },
  carpet: { bg1: '#FEE2E2', bg2: '#FEF3C7', accent: '#B91C1C', glyph: '🧶', subGlyph: '🟥' },
  curtain: { bg1: '#EDE9FE', bg2: '#FCE7F3', accent: '#7C3AED', glyph: '🪟', subGlyph: '🎀' },
  stairs: { bg1: '#F1F5F9', bg2: '#E2E8F0', accent: '#475569', glyph: '🪜', cue: '▁▃▅▇' },
  window: { bg1: '#E0F2FE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '🪟' },
  fence: { bg1: '#DCFCE7', bg2: '#FEF3C7', accent: '#92400E', glyph: '🪵', subGlyph: '🌿' },

  // Unit 3: My Friends
  friend: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '🤝', subGlyph: '😊' },
  tall: { bg1: '#DBEAFE', bg2: '#BFDBFE', accent: '#1D4ED8', glyph: '🧍', cue: '↑↑' },
  short: { bg1: '#DCFCE7', bg2: '#BBF7D0', accent: '#15803D', glyph: '🧒', cue: '↓' },
  slim: { bg1: '#FCE7F3', bg2: '#FBCFE8', accent: '#DB2777', glyph: '🩰' },
  strong: { bg1: '#FEE2E2', bg2: '#FED7AA', accent: '#DC2626', glyph: '💪' },
  round_face: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '😊', cue: '◯' },
  oval_face: { bg1: '#FFEDD5', bg2: '#FEF3C7', accent: '#EA580C', glyph: '👩', cue: '⬭' },
  straight_hair: { bg1: '#EDE9FE', bg2: '#DDD6FE', accent: '#6D28D9', glyph: '👩', cue: '|||' },
  curly_hair: { bg1: '#FCE7F3', bg2: '#FBCFE8', accent: '#DB2777', glyph: '👩‍🦱', cue: '〰️' },
  blonde_hair: { bg1: '#FEF9C3', bg2: '#FDE047', accent: '#CA8A04', glyph: '👱‍♀️' },
  glasses: { bg1: '#E0F2FE', bg2: '#CBD5E1', accent: '#0284C7', glyph: '👓' },
  eye: { bg1: '#E0F2FE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '👁️' },
  nose: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#EA580C', glyph: '👃' },
  mouth: { bg1: '#FEE2E2', bg2: '#FECACA', accent: '#E11D48', glyph: '👄' },
  ear: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '👂' },
  cheek: { bg1: '#FCE7F3', bg2: '#FECDD3', accent: '#E11D48', glyph: '☺️' },
  shoulder: { bg1: '#DBEAFE', bg2: '#BFDBFE', accent: '#2563EB', glyph: '🤷' },
  friendly: { bg1: '#FEF3C7', bg2: '#DCFCE7', accent: '#16A34A', glyph: '🤗' },
  kind: { bg1: '#FCE7F3', bg2: '#FECDD3', accent: '#E11D48', glyph: '💖', subGlyph: '🤲' },
  helpful: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#059669', glyph: '🤝', subGlyph: '🌟' },
  honest: { bg1: '#E0F2FE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '✋', subGlyph: '💯' },
  funny: { bg1: '#FEF9C3', bg2: '#FDE047', accent: '#D97706', glyph: '😂' },
  clever: { bg1: '#EDE9FE', bg2: '#DBEAFE', accent: '#4F46E5', glyph: '💡', subGlyph: '🧠' },
  hard_working: { bg1: '#DBEAFE', bg2: '#CCFBF1', accent: '#0284C7', glyph: '✍️', subGlyph: '📚' },
  confident: { bg1: '#FEF3C7', bg2: '#FED7AA', accent: '#EA580C', glyph: '😎', subGlyph: '🎤' },
  shy: { bg1: '#FCE7F3', bg2: '#FBCFE8', accent: '#DB2777', glyph: '😳', subGlyph: '🙈' },
  patient: { bg1: '#CCFBF1', bg2: '#A7F3D0', accent: '#0D9488', glyph: '⏳', subGlyph: '😌' },
  talkative: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', glyph: '🗣️', subGlyph: '💬' },
  reliable: { bg1: '#DBEAFE', bg2: '#C7D2FE', accent: '#1D4ED8', glyph: '🛡️', subGlyph: '🤝' },
  active: { bg1: '#DCFCE7', bg2: '#BBF7D0', accent: '#16A34A', glyph: '🏃', subGlyph: '⚡' },
  caring: { bg1: '#FCE7F3', bg2: '#FECDD3', accent: '#E11D48', glyph: '🫶', subGlyph: '💐' },

  // Unit 4: My Neighbourhood
  neighbourhood: { bg1: '#DCFCE7', bg2: '#E0F2FE', accent: '#059669', glyph: '🏘️', subGlyph: '🌳' },
  square: { bg1: '#E0F2FE', bg2: '#FEF3C7', accent: '#0284C7', glyph: '⛲', subGlyph: '🏛️' },
  cathedral: { bg1: '#EDE9FE', bg2: '#DDD6FE', accent: '#6D28D9', glyph: '⛪' },
  temple: { bg1: '#FEF3C7', bg2: '#FED7AA', accent: '#B45309', glyph: '🛕' },
  pagoda: { bg1: '#FEE2E2', bg2: '#FEF3C7', accent: '#B91C1C', glyph: '🏯' },
  art_gallery: { bg1: '#FCE7F3', bg2: '#EDE9FE', accent: '#9333EA', glyph: '🏛️', subGlyph: '🖼️' },
  cinema: { bg1: '#EDE9FE', bg2: '#C7D2FE', accent: '#4F46E5', glyph: '🎬', subGlyph: '🍿' },
  supermarket: { bg1: '#DCFCE7', bg2: '#BAE6FD', accent: '#059669', glyph: '🛒', subGlyph: '🏪' },
  market: { bg1: '#FFEDD5', bg2: '#FEF3C7', accent: '#EA580C', glyph: '🧺', subGlyph: '🍎' },
  bookstore: { bg1: '#FEF3C7', bg2: '#DBEAFE', accent: '#1D4ED8', glyph: '🏪', subGlyph: '📚' },
  post_office: { bg1: '#FEF9C3', bg2: '#FDE68A', accent: '#CA8A04', glyph: '🏤', subGlyph: '✉️' },
  bank: { bg1: '#E0E7FF', bg2: '#CBD5E1', accent: '#1E40AF', glyph: '🏦' },
  hospital: { bg1: '#FEE2E2', bg2: '#E0F2FE', accent: '#DC2626', glyph: '🏥' },
  police_station: { bg1: '#DBEAFE', bg2: '#93C5FD', accent: '#1D4ED8', glyph: '🚔', subGlyph: '🏢' },
  railway_station: { bg1: '#F1F5F9', bg2: '#CBD5E1', accent: '#334155', glyph: '🚉', subGlyph: '🚆' },
  bus_stop: { bg1: '#E0F2FE', bg2: '#BAE6FD', accent: '#0284C7', glyph: '🚏', subGlyph: '🚌' },
  park: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#16A34A', glyph: '🏞️', subGlyph: '🌳' },
  restaurant: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#EA580C', glyph: '🍽️', subGlyph: '👨‍🍳' },
  cafe: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#92400E', glyph: '☕', subGlyph: '🥐' },
  bridge: { bg1: '#E0F2FE', bg2: '#CCFBF1', accent: '#0284C7', glyph: '🌉' },
  traffic_lights: { bg1: '#F1F5F9', bg2: '#FEF3C7', accent: '#334155', glyph: '🚦' },
  turn_left: { bg1: '#DBEAFE', bg2: '#93C5FD', accent: '#1D4ED8', glyph: '⬅️', cue: '↰' },
  turn_right: { bg1: '#DBEAFE', bg2: '#93C5FD', accent: '#1D4ED8', glyph: '➡️', cue: '↱' },
  go_straight: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#059669', glyph: '⬆️' },
  cross_road: { bg1: '#FEF3C7', bg2: '#E2E8F0', accent: '#334155', glyph: '🚶', subGlyph: '🦓' },
  peaceful: { bg1: '#DCFCE7', bg2: '#CCFBF1', accent: '#0D9488', glyph: '🕊️', subGlyph: '🌿' },
  quiet: { bg1: '#E0F2FE', bg2: '#EDE9FE', accent: '#4F46E5', glyph: '🤫' },
  noisy: { bg1: '#FEE2E2', bg2: '#FED7AA', accent: '#DC2626', glyph: '📢', subGlyph: '🔊' },
  crowded: { bg1: '#FFEDD5', bg2: '#FECACA', accent: '#EA580C', glyph: '👥', subGlyph: '🏙️' },
  modern: { bg1: '#E0F2FE', bg2: '#C7D2FE', accent: '#2563EB', glyph: '🏙️', subGlyph: '✨' },
  convenient: { bg1: '#DCFCE7', bg2: '#BAE6FD', accent: '#059669', glyph: '👍', subGlyph: '🏪' },
  expensive: { bg1: '#FEF3C7', bg2: '#FECDD3', accent: '#BE123C', glyph: '💎', cue: '$$$' },
  cheap: { bg1: '#DCFCE7', bg2: '#FEF9C3', accent: '#15803D', glyph: '🏷️', cue: '$' },

  // Unit 5: Natural Wonders
  wonder: { bg1: '#CCFBF1', bg2: '#BAE6FD', accent: '#0D9488', glyph: '🏞️', subGlyph: '✨' },
  landscape: { bg1: '#DCFCE7', bg2: '#BAE6FD', accent: '#059669', glyph: '🌄' },
  scenery: { bg1: '#E0F2FE', bg2: '#DCFCE7', accent: '#0284C7', glyph: '🏞️' },
  mountain: { bg1: '#E0E7FF', bg2: '#BAE6FD', accent: '#4338CA', glyph: '⛰️' },
  valley: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#15803D', glyph: '🏞️', subGlyph: '⛰️' },
  river: { bg1: '#CFFAFE', bg2: '#7DD3FC', accent: '#0284C7', glyph: '🏞️', subGlyph: '〰️' },
  lake: { bg1: '#E0F2FE', bg2: '#93C5FD', accent: '#0284C7', glyph: '🌊', subGlyph: '🦆' },
  waterfall: { bg1: '#CFFAFE', bg2: '#BAE6FD', accent: '#0891B2', glyph: '💦', subGlyph: '⛰️' },
  forest: { bg1: '#DCFCE7', bg2: '#86EFAC', accent: '#15803D', glyph: '🌲', subGlyph: '🌳' },
  desert: { bg1: '#FEF3C7', bg2: '#FDBA74', accent: '#D97706', glyph: '🏜️', subGlyph: '🌵' },
  island: { bg1: '#CFFAFE', bg2: '#FEF3C7', accent: '#0891B2', glyph: '🏝️' },
  beach: { bg1: '#FEF3C7', bg2: '#BAE6FD', accent: '#0284C7', glyph: '🏖️' },
  bay: { bg1: '#CFFAFE', bg2: '#A7F3D0', accent: '#0D9488', glyph: '⛵', subGlyph: '🏝️' },
  cave: { bg1: '#E2E8F0', bg2: '#CBD5E1', accent: '#334155', glyph: '🕳️', subGlyph: '⛰️' },
  rock: { bg1: '#F1F5F9', bg2: '#CBD5E1', accent: '#475569', glyph: '🪨' },
  national_park: { bg1: '#DCFCE7', bg2: '#BBF7D0', accent: '#15803D', glyph: '🦌', subGlyph: '🌲' },
  backpack: { bg1: '#DBEAFE', bg2: '#93C5FD', accent: '#1D4ED8', glyph: '🎒' },
  compass_nav: { bg1: '#FEF3C7', bg2: '#BAE6FD', accent: '#0284C7', glyph: '🧭' },
  map: { bg1: '#FEF3C7', bg2: '#DCFCE7', accent: '#059669', glyph: '🗺️' },
  suncream: { bg1: '#FEF9C3', bg2: '#FED7AA', accent: '#EA580C', glyph: '🧴', subGlyph: '☀️' },
  plaster: { bg1: '#FEE2E2', bg2: '#FED7AA', accent: '#E11D48', glyph: '🩹' },
  painkiller: { bg1: '#E0F2FE', bg2: '#FEE2E2', accent: '#DC2626', glyph: '💊' },
  scissors: { bg1: '#F1F5F9', bg2: '#E2E8F0', accent: '#475569', glyph: '✂️' },
  sleeping_bag: { bg1: '#DCFCE7', bg2: '#BAE6FD', accent: '#059669', glyph: '⛺', subGlyph: '🛏️' },
  torch: { bg1: '#FEF9C3', bg2: '#CBD5E1', accent: '#CA8A04', glyph: '🔦' },
  walking_boots: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#92400E', glyph: '🥾' },
  water_bottle: { bg1: '#E0F2FE', bg2: '#CFFAFE', accent: '#0284C7', glyph: '🧴', subGlyph: '💧' },
  camera: { bg1: '#F1F5F9', bg2: '#CBD5E1', accent: '#334155', glyph: '📷' },
  boat: { bg1: '#CFFAFE', bg2: '#93C5FD', accent: '#0284C7', glyph: '⛵' },
  amazing: { bg1: '#FEF3C7', bg2: '#FCE7F3', accent: '#DB2777', glyph: '🤩', subGlyph: '🌟' },

  // Unit 6: Our Tet Holiday
  tet_holiday: { bg1: '#FEE2E2', bg2: '#FEF08A', accent: '#DC2626', glyph: '🏮', subGlyph: '🌸' },
  peach_blossom: { bg1: '#FCE7F3', bg2: '#FBCFE8', accent: '#DB2777', glyph: '🌸' },
  apricot_blossom: { bg1: '#FEF9C3', bg2: '#FDE047', accent: '#CA8A04', glyph: '🌼' },
  kumquat_tree: { bg1: '#DCFCE7', bg2: '#FED7AA', accent: '#EA580C', glyph: '🍊', subGlyph: '🪴' },
  banh_chung: { bg1: '#DCFCE7', bg2: '#86EFAC', accent: '#15803D', glyph: '🟩', subGlyph: '🎋' },
  lucky_money: { bg1: '#FEE2E2', bg2: '#FECACA', accent: '#DC2626', glyph: '🧧' },
  fireworks: { bg1: '#E0E7FF', bg2: '#FDE68A', accent: '#4338CA', glyph: '🎆' },
  lantern: { bg1: '#FEE2E2', bg2: '#FDE68A', accent: '#DC2626', glyph: '🏮' },
  calendar: { bg1: '#FEE2E2', bg2: '#E0F2FE', accent: '#DC2626', glyph: '📅' },
  wish: { bg1: '#FEF3C7', bg2: '#FCE7F3', accent: '#DB2777', glyph: '🙏', subGlyph: '✨' },
  family_gathering: { bg1: '#FFEDD5', bg2: '#FEF3C7', accent: '#EA580C', glyph: '👨‍👩‍👧‍👦', subGlyph: '🏠' },
  relative: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#B45309', glyph: '👴', subGlyph: '👵' },
  first_footer: { bg1: '#FEE2E2', bg2: '#FEF3C7', accent: '#DC2626', glyph: '🚪', subGlyph: '🚶' },
  decorate: { bg1: '#FCE7F3', bg2: '#FEF3C7', accent: '#DB2777', glyph: '🎊', subGlyph: '🏮' },
  clean_furniture: { bg1: '#E0F2FE', bg2: '#DCFCE7', accent: '#0284C7', glyph: '🧽', subGlyph: '✨' },
  sweep: { bg1: '#FEF3C7', bg2: '#FED7AA', accent: '#B45309', glyph: '🧹' },
  shopping: { bg1: '#FCE7F3', bg2: '#DBEAFE', accent: '#DB2777', glyph: '🛍️' },
  special_food: { bg1: '#FFEDD5', bg2: '#FEF3C7', accent: '#EA580C', glyph: '🍲', subGlyph: '🥟' },
  five_fruit_tray: { bg1: '#DCFCE7', bg2: '#FEF08A', accent: '#15803D', glyph: '🍌', subGlyph: '🍉' },
  lion_dance: { bg1: '#FEE2E2', bg2: '#FDE68A', accent: '#DC2626', glyph: '🦁', subGlyph: '🥁' },
  celebrate: { bg1: '#FEF3C7', bg2: '#FCE7F3', accent: '#DB2777', glyph: '🎉' },
  present: { bg1: '#FEE2E2', bg2: '#FCE7F3', accent: '#E11D48', glyph: '🎁' },
  flower: { bg1: '#FCE7F3', bg2: '#DCFCE7', accent: '#DB2777', glyph: '💐' },
  rooster: { bg1: '#FEF3C7', bg2: '#FED7AA', accent: '#D97706', glyph: '🐓' },
  rubbish: { bg1: '#F1F5F9', bg2: '#CBD5E1', accent: '#475569', glyph: '🗑️' },
  break_bowl: { bg1: '#FEE2E2', bg2: '#E2E8F0', accent: '#DC2626', glyph: '🥣', subGlyph: '💥' },
  plant_trees: { bg1: '#DCFCE7', bg2: '#A7F3D0', accent: '#16A34A', glyph: '🌱', subGlyph: '🌳' },
};

// Hand-crafted vector scenes for iconic Grade 6 items so they look like crisp textbook artwork
function renderCustomVector(key: string): React.ReactNode | null {
  switch (key) {
    case 'banh_chung':
      return (
        <g>
          <rect x="64" y="38" width="72" height="72" rx="8" fill="#15803D" stroke="#14532D" strokeWidth="3" />
          <line x1="100" y1="38" x2="100" y2="110" stroke="#FDE68A" strokeWidth="4" />
          <line x1="64" y1="74" x2="136" y2="74" stroke="#FDE68A" strokeWidth="4" />
          <line x1="82" y1="38" x2="82" y2="110" stroke="#FDE68A" strokeWidth="2.5" opacity="0.85" />
          <line x1="118" y1="38" x2="118" y2="110" stroke="#FDE68A" strokeWidth="2.5" opacity="0.85" />
          <circle cx="100" cy="74" r="5" fill="#F59E0B" />
        </g>
      );
    case 'lucky_money':
      return (
        <g>
          <rect x="68" y="28" width="64" height="92" rx="8" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
          <path d="M68 42 Q100 66 132 42" fill="none" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="100" cy="60" r="14" fill="#FBBF24" />
          <rect x="95" y="55" width="10" height="10" fill="#DC2626" />
          <circle cx="52" cy="44" r="6" fill="#F59E0B" opacity="0.8" />
          <circle cx="148" cy="100" r="7" fill="#F59E0B" opacity="0.8" />
        </g>
      );
    case 'calculator':
      return (
        <g>
          <rect x="66" y="24" width="68" height="102" rx="10" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="75" y="34" width="50" height="22" rx="4" fill="#D1FAE5" />
          <text x="120" y="50" textAnchor="end" fontSize="14" fontWeight="700" fill="#065F46" fontFamily="monospace">
            12+8
          </text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={75 + c * 13}
                y={64 + r * 17}
                width="10"
                height="12"
                rx="2.5"
                fill={c === 3 ? '#F59E0B' : '#E2E8F0'}
              />
            ))
          )}
        </g>
      );
    case 'compass':
      return (
        <g>
          <circle cx="100" cy="44" r="7" fill="#0284C7" />
          <rect x="97" y="30" width="6" height="12" rx="2" fill="#0369A1" />
          <line x1="97" y1="50" x2="74" y2="118" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <line x1="103" y1="50" x2="126" y2="116" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <polygon points="74,118 71,126 78,120" fill="#64748B" />
          <rect x="120" y="96" width="8" height="22" rx="2" fill="#F59E0B" transform="rotate(-17 124 107)" />
          <path d="M58 118 A42 18 0 0 0 142 118" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4" />
        </g>
      );
    case 'rubber':
      return (
        <g transform="rotate(-18 100 76)">
          <rect x="54" y="54" width="64" height="44" rx="7" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
          <rect x="108" y="54" width="38" height="44" rx="7" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="104" y="54" width="10" height="44" fill="#FFFFFF" />
        </g>
      );
    case 'blackboard':
      return (
        <g>
          <rect x="34" y="28" width="132" height="84" rx="6" fill="#166534" stroke="#92400E" strokeWidth="7" />
          <text x="100" y="64" textAnchor="middle" fontSize="18" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
            2 + 3 = 5
          </text>
          <line x1="56" y1="82" x2="144" y2="82" stroke="#BBF7D0" strokeWidth="2.5" strokeDasharray="6 4" />
          <rect x="76" y="108" width="48" height="6" rx="2" fill="#B45309" />
          <rect x="86" y="103" width="14" height="5" rx="1" fill="#F8FAFC" />
        </g>
      );
    case 'stilt_house':
      return (
        <g>
          <line x1="62" y1="90" x2="62" y2="128" stroke="#78350F" strokeWidth="5" />
          <line x1="88" y1="90" x2="88" y2="128" stroke="#78350F" strokeWidth="5" />
          <line x1="112" y1="90" x2="112" y2="128" stroke="#78350F" strokeWidth="5" />
          <line x1="138" y1="90" x2="138" y2="128" stroke="#78350F" strokeWidth="5" />
          <rect x="52" y="58" width="96" height="36" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <polygon points="40,60 100,24 160,60" fill="#92400E" stroke="#78350F" strokeWidth="2.5" />
          <rect x="74" y="68" width="18" height="16" rx="2" fill="#FEF3C7" />
          <rect x="108" y="68" width="18" height="16" rx="2" fill="#FEF3C7" />
          <line x1="142" y1="90" x2="156" y2="128" stroke="#92400E" strokeWidth="4" />
          <rect x="28" y="126" width="144" height="8" rx="4" fill="#22C55E" />
        </g>
      );
    case 'wardrobe':
      return (
        <g>
          <rect x="60" y="24" width="80" height="102" rx="6" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <line x1="100" y1="24" x2="100" y2="102" stroke="#78350F" strokeWidth="3" />
          <line x1="60" y1="102" x2="140" y2="102" stroke="#78350F" strokeWidth="3" />
          <circle cx="92" cy="64" r="3.5" fill="#FDE68A" />
          <circle cx="108" cy="64" r="3.5" fill="#FDE68A" />
          <rect x="92" y="111" width="16" height="4" rx="2" fill="#FDE68A" />
        </g>
      );
    case 'fridge':
      return (
        <g>
          <rect x="68" y="22" width="64" height="106" rx="8" fill="#F8FAFC" stroke="#0284C7" strokeWidth="3" />
          <line x1="68" y1="58" x2="132" y2="58" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="78" y1="34" x2="78" y2="48" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="78" y1="68" x2="78" y2="94" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <text x="114" y="45" fontSize="14" textAnchor="middle">
            ❄️
          </text>
        </g>
      );
    case 'waterfall':
      return (
        <g>
          <path d="M26 118 L66 36 L134 36 L174 118 Z" fill="#64748B" />
          <path d="M74 36 Q84 74 72 114 L128 114 Q116 74 126 36 Z" fill="#38BDF8" />
          <line x1="88" y1="44" x2="84" y2="106" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
          <line x1="102" y1="40" x2="102" y2="108" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="114" y1="48" x2="117" y2="104" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="100" cy="118" rx="46" ry="12" fill="#0EA5E9" />
          <ellipse cx="100" cy="116" rx="28" ry="6" fill="#E0F2FE" opacity="0.8" />
        </g>
      );
    case 'cave':
      return (
        <g>
          <path d="M24 124 Q50 28 100 28 Q150 28 176 124 Z" fill="#64748B" />
          <path d="M64 124 Q72 64 100 64 Q128 64 136 124 Z" fill="#0F172A" />
          <polygon points="82,66 86,84 90,66" fill="#94A3B8" />
          <polygon points="106,65 110,82 115,65" fill="#94A3B8" />
          <rect x="20" y="122" width="160" height="10" rx="4" fill="#22C55E" />
        </g>
      );
    default:
      return null;
  }
}

export const VocabIllustration: React.FC<VocabIllustrationProps> = ({ visualKey, className = '' }) => {
  const style: VisualStyle = VISUAL_MAP[visualKey] ?? {
    bg1: '#E0F2FE',
    bg2: '#DBEAFE',
    accent: '#0284C7',
    glyph: '📘',
  };

  const customVector = renderCustomVector(visualKey);
  const gradId = `vgrad-${visualKey}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white select-none ${className}`}
      aria-label="Minh họa từ vựng"
    >
      <svg viewBox="0 0 200 150" className="w-full h-full block" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={style.bg1} />
            <stop offset="100%" stopColor={style.bg2} />
          </linearGradient>
        </defs>
        <rect width="200" height="150" fill={`url(#${gradId})`} />
        <circle cx="28" cy="24" r="24" fill="#FFFFFF" opacity="0.45" />
        <circle cx="176" cy="128" r="32" fill="#FFFFFF" opacity="0.35" />

        {customVector ? (
          customVector
        ) : (
          <g>
            <circle cx="100" cy="75" r="46" fill="#FFFFFF" opacity="0.72" />
            <text
              x={style.subGlyph ? '88' : '100'}
              y="92"
              textAnchor="middle"
              fontSize={style.subGlyph ? '52' : '62'}
            >
              {style.glyph}
            </text>
            {style.subGlyph && (
              <text x="134" y="62" textAnchor="middle" fontSize="30">
                {style.subGlyph}
              </text>
            )}
            {style.cue && (
              <g>
                <rect x="64" y="114" width="72" height="22" rx="11" fill="#FFFFFF" opacity="0.92" />
                <text
                  x="100"
                  y="129"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={style.accent}
                  fontFamily="monospace"
                >
                  {style.cue}
                </text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};

interface SpeakingSceneProps {
  sceneKey: string;
  sceneTitle: string;
}

export const SpeakingSceneIllustration: React.FC<SpeakingSceneProps> = ({ sceneKey, sceneTitle }) => {
  const scenes: Record<
    string,
    { bg1: string; bg2: string; ground: string; emojis: Array<{ e: string; x: number; y: number; s: number }>; caption: string }
  > = {
    unit1_school: {
      bg1: '#E0F2FE',
      bg2: '#BAE6FD',
      ground: '#86EFAC',
      emojis: [
        { e: '☀️', x: 52, y: 46, s: 34 },
        { e: '🏫', x: 200, y: 112, s: 72 },
        { e: '🌳', x: 86, y: 122, s: 44 },
        { e: '🚲', x: 126, y: 148, s: 34 },
        { e: '🎒', x: 282, y: 144, s: 34 },
        { e: '⚽', x: 332, y: 152, s: 28 },
      ],
      caption: 'My New School',
    },
    unit2_house: {
      bg1: '#FEF3C7',
      bg2: '#DCFCE7',
      ground: '#86EFAC',
      emojis: [
        { e: '☁️', x: 64, y: 42, s: 32 },
        { e: '🏡', x: 196, y: 116, s: 76 },
        { e: '🛋️', x: 86, y: 146, s: 34 },
        { e: '🛏️', x: 312, y: 146, s: 34 },
        { e: '🌻', x: 132, y: 150, s: 26 },
        { e: '🪴', x: 268, y: 150, s: 26 },
      ],
      caption: 'My House',
    },
    unit3_friends: {
      bg1: '#FEF9C3',
      bg2: '#FCE7F3',
      ground: '#86EFAC',
      emojis: [
        { e: '☀️', x: 348, y: 44, s: 34 },
        { e: '🌳', x: 64, y: 118, s: 52 },
        { e: '🧑‍🤝‍🧑', x: 186, y: 132, s: 64 },
        { e: '🎸', x: 262, y: 142, s: 36 },
        { e: '🥪', x: 122, y: 150, s: 30 },
        { e: '🐶', x: 324, y: 150, s: 34 },
      ],
      caption: 'My Friends',
    },
    unit4_neighbourhood: {
      bg1: '#E0F2FE',
      bg2: '#E0E7FF',
      ground: '#CBD5E1',
      emojis: [
        { e: '🏛️', x: 96, y: 112, s: 54 },
        { e: '⛲', x: 202, y: 126, s: 52 },
        { e: '🏪', x: 308, y: 114, s: 54 },
        { e: '🚦', x: 150, y: 144, s: 30 },
        { e: '🚲', x: 256, y: 150, s: 32 },
        { e: '🌳', x: 42, y: 126, s: 38 },
      ],
      caption: 'My Neighbourhood',
    },
    unit5_wonders: {
      bg1: '#CFFAFE',
      bg2: '#BAE6FD',
      ground: '#38BDF8',
      emojis: [
        { e: '☀️', x: 340, y: 44, s: 34 },
        { e: '⛰️', x: 108, y: 106, s: 68 },
        { e: '🏝️', x: 256, y: 114, s: 64 },
        { e: '⛵', x: 186, y: 146, s: 40 },
        { e: '🎒', x: 64, y: 152, s: 30 },
        { e: '📷', x: 328, y: 150, s: 30 },
      ],
      caption: 'Natural Wonders of Viet Nam',
    },
    unit6_tet: {
      bg1: '#FEE2E2',
      bg2: '#FEF3C7',
      ground: '#FCA5A5',
      emojis: [
        { e: '🎆', x: 74, y: 52, s: 40 },
        { e: '🏮', x: 200, y: 54, s: 42 },
        { e: '🎆', x: 326, y: 52, s: 40 },
        { e: '🌸', x: 104, y: 130, s: 54 },
        { e: '🧧', x: 200, y: 136, s: 48 },
        { e: '🌼', x: 296, y: 130, s: 54 },
      ],
      caption: 'Our Tet Holiday',
    },
  };

  const scene = scenes[sceneKey] ?? scenes.unit1_school;
  const gradId = `scene-grad-${sceneKey}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <svg viewBox="0 0 400 185" className="w-full h-44 sm:h-52 block" role="img" aria-label={sceneTitle}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={scene.bg1} />
            <stop offset="100%" stopColor={scene.bg2} />
          </linearGradient>
        </defs>
        <rect width="400" height="185" fill={`url(#${gradId})`} />
        <path d="M0 132 Q200 118 400 132 L400 185 L0 185 Z" fill={scene.ground} opacity="0.65" />
        {scene.emojis.map((item, idx) => (
          <text key={idx} x={item.x} y={item.y} textAnchor="middle" fontSize={item.s}>
            {item.e}
          </text>
        ))}
      </svg>
      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
        <span className="font-semibold text-slate-800">{sceneTitle}</span>
        <span>Quan sát tranh & trả lời theo gợi ý bên dưới</span>
      </div>
    </div>
  );
};
