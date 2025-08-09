export interface Example {
  en: string;
  ar: string;
  type: 'word' | 'sentence';
}

export interface Lesson {
  id: string;
  unit: string;
  title_en: string;
  title_ar:string;
  content_en: string;
  content_ar: string;
  examples: Example[];
}

export interface Question {
  question_en: string;
  question_ar: string;
  options: { en: string; ar: string }[];
  correctIndex: number;
}

export interface Quiz {
  id: string;
  unit: string;
  title_en: string;
  title_ar: string;
  questions: Question[];
}
