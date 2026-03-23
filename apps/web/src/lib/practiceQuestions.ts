export interface PracticeQuestion {
  id: string;
  prompt: string;
  promptType: 'emoji' | 'hangul' | 'romanization' | 'text';
  answer: string;
  options: string[];
  categoryHint: string;
  category: string;
  hintKey?: string;
}

// Helper: pick n random items excluding `exclude`
function pickDistractors(pool: string[], exclude: string, n: number): string[] {
  const candidates = pool.filter(x => x !== exclude);
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  return candidates.slice(0, n);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Template {
  prompt: string;
  promptType: 'emoji' | 'hangul' | 'romanization' | 'text';
  answer: string;
  hintKey?: string;
}

const KOREAN_WORDS_TEMPLATES: Template[] = [
  { prompt: '🐱', promptType: 'emoji', answer: '고양이', hintKey: 'pw_cat' },
  { prompt: '🐶', promptType: 'emoji', answer: '강아지', hintKey: 'pw_dog' },
  { prompt: '🐦', promptType: 'emoji', answer: '새', hintKey: 'pw_bird' },
  { prompt: '🐟', promptType: 'emoji', answer: '물고기', hintKey: 'pw_fish' },
  { prompt: '🐘', promptType: 'emoji', answer: '코끼리', hintKey: 'pw_elephant' },
  { prompt: '🐯', promptType: 'emoji', answer: '호랑이', hintKey: 'pw_tiger' },
  { prompt: '🐻', promptType: 'emoji', answer: '곰', hintKey: 'pw_bear' },
  { prompt: '🐰', promptType: 'emoji', answer: '토끼', hintKey: 'pw_rabbit' },
  { prompt: '🐸', promptType: 'emoji', answer: '개구리', hintKey: 'pw_frog' },
  { prompt: '🐢', promptType: 'emoji', answer: '거북이', hintKey: 'pw_turtle' },
  { prompt: '🍎', promptType: 'emoji', answer: '사과', hintKey: 'pw_apple' },
  { prompt: '🍌', promptType: 'emoji', answer: '바나나', hintKey: 'pw_banana' },
  { prompt: '🍊', promptType: 'emoji', answer: '오렌지', hintKey: 'pw_orange' },
  { prompt: '🍇', promptType: 'emoji', answer: '포도', hintKey: 'pw_grape' },
  { prompt: '🍓', promptType: 'emoji', answer: '딸기', hintKey: 'pw_strawberry' },
  { prompt: '🌊', promptType: 'emoji', answer: '바다', hintKey: 'pw_sea' },
  { prompt: '⛰️', promptType: 'emoji', answer: '산', hintKey: 'pw_mountain' },
  { prompt: '🌲', promptType: 'emoji', answer: '나무', hintKey: 'pw_tree' },
  { prompt: '🌸', promptType: 'emoji', answer: '꽃', hintKey: 'pw_flower' },
  { prompt: '☀️', promptType: 'emoji', answer: '태양', hintKey: 'pw_sun' },
  { prompt: '🚗', promptType: 'emoji', answer: '자동차', hintKey: 'pw_car' },
  { prompt: '✈️', promptType: 'emoji', answer: '비행기', hintKey: 'pw_airplane' },
  { prompt: '🏠', promptType: 'emoji', answer: '집', hintKey: 'pw_house' },
  { prompt: '📚', promptType: 'emoji', answer: '책', hintKey: 'pw_book' },
];

const HANGUL_LETTERS_TEMPLATES: Template[] = [
  { prompt: 'ㄱ', promptType: 'hangul', answer: 'g/k' },
  { prompt: 'ㄴ', promptType: 'hangul', answer: 'n' },
  { prompt: 'ㄷ', promptType: 'hangul', answer: 'd/t' },
  { prompt: 'ㄹ', promptType: 'hangul', answer: 'r/l' },
  { prompt: 'ㅁ', promptType: 'hangul', answer: 'm' },
  { prompt: 'ㅂ', promptType: 'hangul', answer: 'b/p' },
  { prompt: 'ㅅ', promptType: 'hangul', answer: 's' },
  { prompt: 'ㅇ', promptType: 'hangul', answer: 'ng' },
  { prompt: 'ㅈ', promptType: 'hangul', answer: 'j' },
  { prompt: 'ㅊ', promptType: 'hangul', answer: 'ch' },
  { prompt: 'ㅋ', promptType: 'hangul', answer: 'k' },
  { prompt: 'ㅌ', promptType: 'hangul', answer: 't' },
  { prompt: 'ㅍ', promptType: 'hangul', answer: 'p' },
  { prompt: 'ㅎ', promptType: 'hangul', answer: 'h' },
  { prompt: 'ㅏ', promptType: 'hangul', answer: 'a' },
  { prompt: 'ㅓ', promptType: 'hangul', answer: 'eo' },
  { prompt: 'ㅗ', promptType: 'hangul', answer: 'o' },
  { prompt: 'ㅜ', promptType: 'hangul', answer: 'u' },
  { prompt: 'ㅡ', promptType: 'hangul', answer: 'eu' },
  { prompt: 'ㅣ', promptType: 'hangul', answer: 'i' },
  { prompt: 'ㅐ', promptType: 'hangul', answer: 'ae' },
  { prompt: 'ㅔ', promptType: 'hangul', answer: 'e' },
  { prompt: 'ㅛ', promptType: 'hangul', answer: 'yo' },
  { prompt: 'ㅠ', promptType: 'hangul', answer: 'yu' },
];

const KOREAN_VERBS_TEMPLATES: Template[] = [
  { prompt: '🏃', promptType: 'emoji', answer: '달리다', hintKey: 'pv_run' },
  { prompt: '🍽️', promptType: 'emoji', answer: '먹다', hintKey: 'pv_eat' },
  { prompt: '🥤', promptType: 'emoji', answer: '마시다', hintKey: 'pv_drink' },
  { prompt: '😴', promptType: 'emoji', answer: '자다', hintKey: 'pv_sleep' },
  { prompt: '📖', promptType: 'emoji', answer: '읽다', hintKey: 'pv_read' },
  { prompt: '✍️', promptType: 'emoji', answer: '쓰다', hintKey: 'pv_write' },
  { prompt: '👂', promptType: 'emoji', answer: '듣다', hintKey: 'pv_listen' },
  { prompt: '👀', promptType: 'emoji', answer: '보다', hintKey: 'pv_see' },
  { prompt: '🗣️', promptType: 'emoji', answer: '말하다', hintKey: 'pv_speak' },
  { prompt: '🚶', promptType: 'emoji', answer: '걷다', hintKey: 'pv_walk' },
  { prompt: '🏊', promptType: 'emoji', answer: '수영하다', hintKey: 'pv_swim' },
  { prompt: '🎤', promptType: 'emoji', answer: '노래하다', hintKey: 'pv_sing' },
  { prompt: '💃', promptType: 'emoji', answer: '춤추다', hintKey: 'pv_dance' },
  { prompt: '🍳', promptType: 'emoji', answer: '요리하다', hintKey: 'pv_cook' },
  { prompt: '📝', promptType: 'emoji', answer: '공부하다', hintKey: 'pv_study' },
  { prompt: '🎮', promptType: 'emoji', answer: '놀다', hintKey: 'pv_play' },
  { prompt: '🛒', promptType: 'emoji', answer: '사다', hintKey: 'pv_buy' },
  { prompt: '🎁', promptType: 'emoji', answer: '주다', hintKey: 'pv_give' },
  { prompt: '😂', promptType: 'emoji', answer: '웃다', hintKey: 'pv_laugh' },
  { prompt: '😢', promptType: 'emoji', answer: '울다', hintKey: 'pv_cry' },
  { prompt: '❤️', promptType: 'emoji', answer: '사랑하다', hintKey: 'pv_love' },
  { prompt: '🤝', promptType: 'emoji', answer: '만나다', hintKey: 'pv_meet' },
  { prompt: '✈️', promptType: 'emoji', answer: '여행하다', hintKey: 'pv_travel' },
  { prompt: '🚪', promptType: 'emoji', answer: '열다', hintKey: 'pv_open' },
];

const NATIVE_NUMBERS_TEMPLATES: Template[] = [
  { prompt: '⭐', promptType: 'text', answer: '하나', hintKey: 'nn_1' },
  { prompt: '🍎🍎', promptType: 'text', answer: '둘', hintKey: 'nn_2' },
  { prompt: '🌸🌸🌸', promptType: 'text', answer: '셋', hintKey: 'nn_3' },
  { prompt: '🍌🍌🍌🍌', promptType: 'text', answer: '넷', hintKey: 'nn_4' },
  { prompt: '🍊🍊🍊🍊🍊', promptType: 'text', answer: '다섯', hintKey: 'nn_5' },
  { prompt: '🌲🌲🌲🌲🌲🌲', promptType: 'text', answer: '여섯' },
  { prompt: '🐰🐰🐰🐰🐰🐰🐰', promptType: 'text', answer: '일곱' },
  { prompt: '❤️❤️❤️❤️❤️❤️❤️❤️', promptType: 'text', answer: '여덟' },
  { prompt: '🍒🍒🍒🍒🍒🍒🍒🍒🍒', promptType: 'text', answer: '아홉' },
  { prompt: '🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵', promptType: 'text', answer: '열', hintKey: 'nn_10' },
];

const KOREAN_NUMBERS_TEMPLATES: Template[] = [
  { prompt: '1', promptType: 'text', answer: '일', hintKey: 'n_s1' },
  { prompt: '2', promptType: 'text', answer: '이' },
  { prompt: '3', promptType: 'text', answer: '삼' },
  { prompt: '4', promptType: 'text', answer: '사', hintKey: 'n_s4' },
  { prompt: '5', promptType: 'text', answer: '오' },
  { prompt: '6', promptType: 'text', answer: '육' },
  { prompt: '7', promptType: 'text', answer: '칠' },
  { prompt: '8', promptType: 'text', answer: '팔' },
  { prompt: '9', promptType: 'text', answer: '구' },
  { prompt: '10', promptType: 'text', answer: '십', hintKey: 'n_s10' },
];

const KOREAN_SENTENCES_TEMPLATES: Template[] = [
  { prompt: '나는 ___을 먹어요.', promptType: 'text', answer: '밥', hintKey: 'ps_eat' },
  { prompt: '저는 ___을 마셔요.', promptType: 'text', answer: '물', hintKey: 'ps_drink' },
  { prompt: '저는 ___에 가요.', promptType: 'text', answer: '학교', hintKey: 'ps_school' },
  { prompt: '제 ___는 착해요.', promptType: 'text', answer: '친구', hintKey: 'ps_friend' },
  { prompt: '우리 집에 ___가 있어요.', promptType: 'text', answer: '강아지', hintKey: 'ps_dog' },
  { prompt: '___을 읽어요.', promptType: 'text', answer: '책', hintKey: 'ps_book' },
  { prompt: '한국어를 ___해요.', promptType: 'text', answer: '공부', hintKey: 'ps_korean' },
  { prompt: '음악을 ___어요.', promptType: 'text', answer: '들', hintKey: 'ps_music' },
  { prompt: '당신을 ___해요.', promptType: 'text', answer: '사랑', hintKey: 'ps_love' },
  { prompt: '저는 ___해요.', promptType: 'text', answer: '행복', hintKey: 'ps_happy' },
  { prompt: '많이 ___해요.', promptType: 'text', answer: '피곤', hintKey: 'ps_tired' },
  { prompt: '오늘 날씨가 ___요.', promptType: 'text', answer: '추워', hintKey: 'ps_cold' },
  { prompt: '꽃이 ___요.', promptType: 'text', answer: '예뻐', hintKey: 'ps_beautiful' },
  { prompt: '기차가 ___요.', promptType: 'text', answer: '빨라', hintKey: 'ps_fast' },
  { prompt: '코끼리가 ___요.', promptType: 'text', answer: '커', hintKey: 'ps_big' },
  { prompt: '___이 자고 있어요.', promptType: 'text', answer: '고양이', hintKey: 'ps_cat' },
  { prompt: '___이 없어요.', promptType: 'text', answer: '돈', hintKey: 'ps_money' },
  { prompt: '___로 전화해요.', promptType: 'text', answer: '핸드폰', hintKey: 'ps_phone' },
];

const CATEGORY_MAP: Record<string, { templates: Template[]; hint: string }> = {
  KOREAN_WORDS: { templates: KOREAN_WORDS_TEMPLATES, hint: 'What is this in Korean?' },
  HANGUL_LETTERS: { templates: HANGUL_LETTERS_TEMPLATES, hint: 'Romanize this letter' },
  KOREAN_VERBS: { templates: KOREAN_VERBS_TEMPLATES, hint: 'What is this verb in Korean?' },
  NATIVE_NUMBERS: { templates: NATIVE_NUMBERS_TEMPLATES, hint: 'Count the objects' },
  KOREAN_NUMBERS: { templates: KOREAN_NUMBERS_TEMPLATES, hint: 'What is this number in Korean?' },
  KOREAN_SENTENCES: { templates: KOREAN_SENTENCES_TEMPLATES, hint: 'Fill in the blank' },
};

export function generatePracticeQuestions(category: string, count: number): PracticeQuestion[] {
  const entry = CATEGORY_MAP[category] ?? CATEGORY_MAP['KOREAN_WORDS'];
  const templates = entry.templates;
  const allAnswers = templates.map(t => t.answer);

  const shuffled = shuffle(templates).slice(0, count);
  return shuffled.map((t, i) => {
    const distractors = pickDistractors(allAnswers, t.answer, 3);
    const options = shuffle([t.answer, ...distractors]);
    return {
      id: `practice-${i}-${t.prompt}`,
      prompt: t.prompt,
      promptType: t.promptType,
      answer: t.answer,
      options,
      categoryHint: entry.hint,
      category,
      hintKey: t.hintKey,
    };
  });
}
