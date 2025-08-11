
export interface GrammarRule {
  rule: string;
  details: { [key: string]: string | string[] | { [key: string]: string } };
  note: string;
}

export interface Vocabulary {
  english: string;
  arabic: string;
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
