export interface GrammarRule {
  rule: string;
  rule_ar: string;
  explanation_en: string;
  explanation_ar: string;
  signal_words_en: string[];
  signal_words_ar: string[];
  structure_en: {
    affirmative: string;
    negative: string;
    question: string;
  };
  structure_ar: {
    affirmative: string;
    negative: string;
    question: string;
  };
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

export interface ListeningItem {
  audio: string;
  text: string;
}

export interface Lesson {
  id: string;
  unit: string;
  title: string;
  grammar: GrammarRule[];
  vocabulary: Vocabulary[];
  quizzes: Question[];
  listening: ListeningItem[];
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
