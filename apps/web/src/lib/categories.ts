import type { GameSettings } from '@hangul-quest/shared';

export type Category = GameSettings['category'];

/** Single source of truth for category display order and emojis. */
export const CATEGORIES: { id: Category; emoji: string }[] = [
  { id: 'HANGUL_LETTERS',    emoji: '🔤' },
  { id: 'KOREAN_WORDS',      emoji: '🇰🇷' },
  { id: 'KOREAN_VERBS',      emoji: '🏃' },
  { id: 'KOREAN_NUMBERS',    emoji: '🔢' },
  { id: 'NATIVE_NUMBERS',    emoji: '🖐️' },
  { id: 'KOREAN_SENTENCES',  emoji: '💬' },
];

export const CATEGORY_EMOJIS: Record<Category, string> = Object.fromEntries(
  CATEGORIES.map(c => [c.id, c.emoji])
) as Record<Category, string>;
