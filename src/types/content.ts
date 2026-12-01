export const categories = [
  'Одежда',
  'Обувь',
  'Кастомизация',
  'Реставрация',
] as const;
export type Category = (typeof categories)[number];

export interface Craft {
  id: string;
  title: string;
  description: string;
  category: Category;
  tags: string[];
  scale?: string;
  status: 'draft' | 'published';
  materials: string[];
  steps: string[];
  safetyNote?: string;
}

export interface Article {
  id: string;
  title: string;
  topic: string;
  excerpt: string;
  status: 'draft' | 'published';
  paragraphs: string[];
}

export interface UsefulLink {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
}
