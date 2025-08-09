import type { Lesson, Quiz } from '@/types';

export const mockLessons: Lesson[] = [
  {
    id: '1',
    unit: 'Unit 1',
    title_en: 'Greetings and Introductions',
    title_ar: 'التحيات والتعارف',
    content_en:
      'This lesson covers common phrases used for greetings and introductions in English. You will learn how to say hello, ask someone their name, and introduce yourself.',
    content_ar:
      'يغطي هذا الدرس العبارات الشائعة المستخدمة في التحيات والتعارف باللغة الإنجليزية. ستتعلم كيف تقول مرحباً، وتسأل شخصاً عن اسمه، وتقدم نفسك.',
    examples: [
      { en: 'Hello', ar: 'مرحباً', type: 'word' },
      { en: 'What is your name?', ar: 'ما اسمك؟', type: 'sentence' },
      { en: 'My name is John.', ar: 'اسمي جون.', type: 'sentence' },
      { en: 'Goodbye', ar: 'وداعاً', type: 'word' },
    ],
  },
  {
    id: '2',
    unit: 'Unit 1',
    title_en: 'Talking About Family',
    title_ar: 'التحدث عن العائلة',
    content_en: 'Learn vocabulary related to family members and how to describe your family.',
    content_ar: 'تعلم المفردات المتعلقة بأفراد الأسرة وكيفية وصف عائلتك.',
    examples: [
      { en: 'Father', ar: 'أب', type: 'word' },
      { en: 'Mother', ar: 'أم', type: 'word' },
      { en: 'This is my sister.', ar: 'هذه أختي.', type: 'sentence' },
      { en: 'I have two brothers.', ar: 'لدي أخوين.', type: 'sentence' },
    ],
  },
  {
    id: '3',
    unit: 'Unit 2',
    title_en: 'Numbers and Counting',
    title_ar: 'الأرقام والعد',
    content_en: 'Learn how to count from 1 to 100 and use numbers in sentences.',
    content_ar: 'تعلم كيفية العد من 1 إلى 100 واستخدام الأرقام في الجمل.',
    examples: [
        { en: 'One', ar: 'واحد', type: 'word' },
        { en: 'Ten', ar: 'عشرة', type: 'word' },
        { en: 'I have three books.', ar: 'لدي ثلاثة كتب.', type: 'sentence' },
    ]
  }
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'unit1',
    unit: 'Unit 1: Greetings',
    title_en: 'Quiz on Greetings',
    title_ar: 'اختبار في التحيات',
    questions: [
      {
        question_en: "How do you say 'Hello' in Arabic?",
        question_ar: "كيف تقول 'Hello' باللغة العربية؟",
        options: [
          { en: 'Shukran', ar: 'شكراً' },
          { en: 'Marhaban', ar: 'مرحباً' },
          { en: "Ma'a as-salama", ar: 'مع السلامة' },
        ],
        correctIndex: 1,
      },
      {
        question_en: "What does 'What is your name?' mean in Arabic?",
        question_ar: "ما معنى 'What is your name?' باللغة العربية؟",
        options: [
          { en: 'Kayfa haluk?', ar: 'كيف حالك؟' },
          { en: 'Kam umruk?', ar: 'كم عمرك؟' },
          { en: 'Ma ismuk?', ar: 'ما اسمك؟' },
        ],
        correctIndex: 2,
      },
       {
        question_en: "Which of these is a family member?",
        question_ar: "أي من هؤلاء هو فرد من أفراد العائلة؟",
        options: [
          { en: 'Friend', ar: 'صديق' },
          { en: 'Brother', ar: 'أخ' },
          { en: 'Teacher', ar: 'معلم' },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'unit2',
    unit: 'Unit 2: Family',
    title_en: 'Quiz on Family Members',
    title_ar: 'اختبار في أفراد العائلة',
    questions: [
      {
        question_en: "The word for 'Mother' in Arabic is:",
        question_ar: "كلمة 'Mother' باللغة العربية هي:",
        options: [
          { en: 'Ab', ar: 'أب' },
          { en: 'Umm', ar: 'أم' },
          { en: 'Ukht', ar: 'أخت' },
        ],
        correctIndex: 1,
      },
      {
        question_en: "How do you say 'I have one sister'?",
        question_ar: "كيف تقول 'I have one sister'؟",
        options: [
          { en: 'Indi akh wahid', ar: 'عندي أخ واحد' },
          { en: 'Indi ab wahid', ar: 'عندي أب واحد' },
          { en: 'Indi ukht wahida', ar: 'عندي أخت واحدة' },
        ],
        correctIndex: 2,
      },
    ],
  },
];
