
export interface GrammarRule {
  rule: string;
  rule_ar: string;
  explanation_en: string;
  explanation_ar: string;
  signal_words_en: string[];
  signal_words_ar: string[];
  structure_en: { [key: string]: string };
  structure_ar: { [key: string]: string };
  examples: { en: string; ar: string }[];
}

export interface Vocabulary {
  en: string;
  ar: string;
}

export interface McqQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface TrueFalseQuestion {
  question: string;
  answer: boolean;
  explanation: string;
}

export interface Questions {
  mcq: McqQuestion[];
  true_false: TrueFalseQuestion[];
}

export interface Conversation {
  text: string;
}

export interface Lesson {
  id: string; 
  unit: number;
  lesson: number;
  title: string;
  grammar: GrammarRule[];
  vocabulary: Vocabulary[];
  conversations: Conversation[];
  questions: Questions;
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
