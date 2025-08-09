export interface GrammarRule {
  rule: string;
  rule_ar: string;
  examples: { en: string; ar: string }[];
}

export interface Vocabulary {
  en: string;
  ar: string;
}

export interface Question {
  question: string;
  options: string[];
  answer: string;
}

export interface Lesson {
  id: string;
  unit: string;
  title: string;
  grammar: GrammarRule[];
  vocabulary: Vocabulary[];
  quizzes: Question[];
}

export interface DictionaryEntry {
  en: string;
  ar: string;
  example_en: string;
  example_ar: string;
}

export interface DictionaryCategory {
  name: string;
  words: DictionaryEntry[];
}
