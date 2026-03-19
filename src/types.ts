export type Category = 'Grammar' | 'Speaking' | 'Vocabulary' | 'Pronunciation';

export interface Topic {
  id: string;
  title: string;
  category: Category;
  date: string;
  description: string;
  newWords: number;
  exercises: number;
  explanation: string;
  keyRule: string;
  examples: { en: string; es: string }[];
  vocabulary: VocabularyItem[];
}

export interface VocabularyItem {
  word: string;
  translation: string;
  example: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrasal verb' | 'preposition';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
