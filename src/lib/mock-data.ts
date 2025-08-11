import type { Lesson } from '@/types';

export const mockLessons: Lesson[] = [
  {
    id: 'unit-1',
    unit: 'Unit 1',
    title: 'Around Town',
    grammar: [
      {
        rule: 'Present Simple for Scheduled Events',
        rule_ar: 'المضارع البسيط للأحداث المجدولة',
        explanation_en:
          "We use the Present Simple tense to talk about events that are scheduled or timetabled, such as transport times, opening hours, and lessons. For plural subjects, use the base form of the verb. For singular third person (he/she/it), add 's' or 'es' to the verb.",
        explanation_ar:
          'نستخدم زمن المضارع البسيط للحديث عن الأحداث التي لها مواعيد ثابتة، مثل مواعيد المواصلات، أوقات العمل، والحصص الدراسية. مع الفاعل الجمع نستخدم الفعل في صورته الأساسية، ومع المفرد الغائب (هو/هي/غير العاقل) نضيف (s) أو (es) للفعل.',
        signal_words_en: [
          'every day',
          'every week',
          'on Mondays',
          'at 8 am',
          'always',
          'usually',
          'often',
          'never',
          'in the morning',
        ],
        signal_words_ar: [
          'كل يوم',
          'كل أسبوع',
          'أيام الإثنين',
          'الساعة 8 صباحًا',
          'دائمًا',
          'عادةً',
          'غالبًا',
          'أبدًا',
          'في الصباح',
        ],
        structure_en: {
          affirmative: 'Subject + Verb(s/es) + Object',
          negative: 'Subject + do/does not + Base Verb + Object',
          question: 'Do/Does + Subject + Base Verb + Object?',
        },
        structure_ar: {
          affirmative: 'الفاعل + الفعل (s/es) + المفعول',
          negative: 'الفاعل + do/does not + الفعل في صورته الأساسية + المفعول',
          question: 'Do/Does + الفاعل + الفعل في صورته الأساسية + المفعول؟',
        },
        examples: [
          { en: 'The train leaves at 8:20.', ar: 'يغادر القطار في الساعة 8:20.' },
          { en: 'The museum opens at 9 am.', ar: 'يفتح المتحف في الساعة 9 صباحًا.' },
          { en: 'The shop closes at 5 pm.', ar: 'يغلق المتجر في الساعة 5 مساءً.' },
        ],
      },
      {
        rule: 'Prepositions of Time and Place',
        rule_ar: 'حروف الجر الخاصة بالوقت والمكان',
        explanation_en:
          "Prepositions of time show when something happens. 'On' is used for days and dates, 'at' for specific times, and 'in' for months, years, and parts of the day. Prepositions of place describe where something is: 'next to', 'between', 'opposite', 'on the corner'.",
        explanation_ar:
          'توضح حروف الجر الخاصة بالوقت متى يحدث الشيء. نستخدم (on) مع الأيام والتواريخ، و(at) مع الأوقات المحددة، و(in) مع الشهور والسنوات وأجزاء اليوم. أما حروف الجر الخاصة بالمكان فتصف موقع الشيء مثل: (next to) بجوار، (between) بين، (opposite) مقابل، (on the corner) على الزاوية.',
        signal_words_en: [
          'on Friday',
          'at 10 am',
          'in July',
          'next to',
          'between',
          'opposite',
          'on the corner',
        ],
        signal_words_ar: [
          'يوم الجمعة',
          'الساعة 10 صباحًا',
          'في يوليو',
          'بجوار',
          'بين',
          'مقابل',
          'على الزاوية',
        ],
        structure_en: {
          affirmative: 'Subject + Verb + Preposition of Time + Time expression',
          negative: 'Subject + Verb + Preposition of Place + Location',
          question: 'N/A',
        },
        structure_ar: {
          affirmative: 'الفاعل + الفعل + حرف الجر الخاص بالوقت + تعبير الوقت',
          negative: 'الفاعل + الفعل + حرف الجر الخاص بالمكان + الموقع',
          question: 'غير متاح',
        },
        examples: [
          {
            en: 'We have English on Thursday at 10 am.',
            ar: 'لدينا لغة إنجليزية يوم الخميس الساعة 10 صباحًا.',
          },
          { en: 'The bank is opposite the library.', ar: 'البنك مقابل المكتبة.' },
          { en: 'The park is next to the school.', ar: 'الحديقة بجوار المدرسة.' },
        ],
      },
    ],
    vocabulary: [
      { en: 'museum', ar: 'متحف' },
      { en: 'aquarium', ar: 'حوض أسماك' },
      { en: 'library', ar: 'مكتبة' },
      { en: 'botanical gardens', ar: 'حدائق نباتية' },
      { en: 'station', ar: 'محطة' },
      { en: 'market', ar: 'سوق' },
      { en: 'restaurant', ar: 'مطعم' },
      { en: 'bank', ar: 'بنك' },
      { en: 'sports centre', ar: 'مركز رياضي' },
      { en: 'corner', ar: 'زاوية' },
    ],
    quizzes: [
      {
        question: 'The museum ____ at 9 am.',
        options: ['opens', 'open', 'opening', 'opened'],
        answer: 'opens',
      },
      {
        question: 'I go swimming ____ the afternoon on Saturdays.',
        options: ['on', 'at', 'in', 'by'],
        answer: 'in',
      },
      {
        question: 'The train to Port Said ____ this station at 3:15.',
        options: ['leave', 'leaves', 'leaving', 'left'],
        answer: 'leaves',
      },
      {
        question: 'The aquarium is ____ the botanical gardens.',
        options: ['next to', 'on', 'between', 'opposite'],
        answer: 'opposite',
      },
      {
        question: 'Which sentence is correct?',
        options: [
          'I have English on Thursday at 10 am.',
          'I have English in Thursday at 10 am.',
          'I have English by Thursday at 10 am.',
          'I have English to Thursday at 10 am.',
        ],
        answer: 'I have English on Thursday at 10 am.',
      },
      {
        question: 'Where is the bank?',
        options: [
          'It’s next to the aquarium.',
          'It’s between the museum and the restaurant.',
          'It’s opposite the library.',
          'It’s on the corner of the botanical gardens.',
        ],
        answer: 'It’s next to the aquarium.',
      },
      {
        question: 'The shop ____ at 5 pm every day.',
        options: ['close', 'closes', 'closing', 'closed'],
        answer: 'closes',
      },
      {
        question: 'We have English ____ Monday mornings.',
        options: ['on', 'at', 'in', 'by'],
        answer: 'on',
      },
      {
        question: 'The park is ____ the school and the market.',
        options: ['between', 'next to', 'opposite', 'on'],
        answer: 'between',
      },
      {
        question: 'Ismailia is ____ Port Said and Suez.',
        options: ['between', 'opposite', 'next to', 'on'],
        answer: 'between',
      },
      {
        question: 'We have breakfast ____ 7 am.',
        options: ['at', 'on', 'in', 'by'],
        answer: 'at',
      },
      {
        question: 'The film starts ____ 9 o’clock.',
        options: ['in', 'at', 'on', 'by'],
        answer: 'at',
      },
      {
        question: 'She goes jogging ____ the morning.',
        options: ['at', 'in', 'on', 'by'],
        answer: 'in',
      },
      {
        question: 'The post office is ____ the bank.',
        options: ['next to', 'opposite', 'between', 'on'],
        answer: 'next to',
      },
      {
        question: 'The school is ____ the library.',
        options: ['opposite', 'next to', 'between', 'at'],
        answer: 'opposite',
      },
      {
        question: 'They play football ____ Fridays.',
        options: ['on', 'at', 'in', 'by'],
        answer: 'on',
      },
      {
        question: 'My birthday is ____ June 15th.',
        options: ['at', 'on', 'in', 'by'],
        answer: 'on',
      },
      {
        question: 'The lesson finishes ____ noon.',
        options: ['in', 'at', 'on', 'by'],
        answer: 'at',
      },
      {
        question: 'The library ____ at 8:30 am.',
        options: ['opens', 'open', 'opening', 'opened'],
        answer: 'opens',
      },
      {
        question: 'We have lunch ____ the afternoon.',
        options: ['on', 'at', 'in', 'by'],
        answer: 'in',
      },
    ],
    listening: [
      { audio: 'unit1_dialogue1.mp3', text: 'Excuse me, how can I get to the museum?' },
      {
        audio: 'unit1_dialogue2.mp3',
        text: 'Go straight on, then turn left. The museum is opposite the park.',
      },
      { audio: 'unit1_dialogue3.mp3', text: 'Is there a bank near here?' },
      { audio: 'unit1_dialogue4.mp3', text: 'Yes, it’s next to the post office.' },
      { audio: 'unit1_dialogue5.mp3', text: 'What time does the train leave?' },
      { audio: 'unit1_dialogue6.mp3', text: 'It leaves at 8:20 from platform 3.' },
    ],
  },
];
