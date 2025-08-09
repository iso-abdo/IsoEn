import type { Lesson } from '@/types';

export const mockLessons: Lesson[] = [
  {
    id: 'unit-1',
    unit: 'Unit 1',
    title: 'Around Town',
    grammar: [
      {
        rule: 'Present Simple for scheduled events',
        rule_ar: 'المضارع البسيط للأحداث المجدولة',
        examples: [
          { en: 'The train leaves at 8:20.', ar: 'يغادر القطار في الساعة 8:20.' },
          { en: 'The museum opens at 9 am.', ar: 'يفتح المتحف في الساعة 9 صباحًا.' },
          { en: 'The film starts at nine o\'clock.', ar: 'يبدأ الفيلم في الساعة التاسعة.' },
          { en: 'The library closes at 5 pm.', ar: 'تغلق المكتبة الساعة 5 مساءً.' },
        ],
      },
      {
        rule: 'Prepositions of time',
        rule_ar: 'حروف الجر الخاصة بالوقت',
        examples: [
          { en: 'I have tennis lessons at 9 am.', ar: 'لديّ دروس تنس في الساعة 9 صباحًا.' },
          { en: 'We go to the park on Saturday mornings.', ar: 'نذهب إلى الحديقة صباح أيام السبت.' },
          { en: 'The shop is closed on Fridays.', ar: 'المتجر مغلق أيام الجمعة.' },
          { en: 'They visit their grandparents in the afternoon.', ar: 'يزورون أجدادهم بعد الظهر.' },
        ],
      },
      {
        rule: 'Prepositions of place',
        rule_ar: 'حروف الجر الخاصة بالمكان',
        examples: [
          { en: 'The museum is next to the library.', ar: 'المتحف بجوار المكتبة.' },
          { en: 'The bank is opposite the station.', ar: 'البنك مقابل المحطة.' },
          { en: 'The market is between the restaurant and the park.', ar: 'السوق بين المطعم والحديقة.' },
          { en: 'The aquarium is on the corner of the street.', ar: 'حوض الأسماك في زاوية الشارع.' },
        ],
      },
    ],
    vocabulary: [
      { en: 'museum', ar: 'متحف' },
      { en: 'aquarium', ar: 'حوض أسماك' },
      { en: 'botanical garden', ar: 'حديقة نباتية' },
      { en: 'station', ar: 'محطة' },
      { en: 'platform', ar: 'رصيف القطار' },
      { en: 'tram', ar: 'ترام' },
      { en: 'ferry', ar: 'عبّارة' },
      { en: 'market', ar: 'سوق' },
      { en: 'restaurant', ar: 'مطعم' },
      { en: 'straight on', ar: 'امشِ للأمام' },
      { en: 'turn left', ar: 'انعطف يسارًا' },
      { en: 'turn right', ar: 'انعطف يمينًا' },
      { en: 'go past', ar: 'تجاوز' },
      { en: 'between', ar: 'بين' },
      { en: 'opposite', ar: 'مقابل' },
      { en: 'next to', ar: 'بجوار' },
    ],
    quizzes: [
      {
        question: 'The museum ____ at 9 am.',
        options: ['open', 'opens', 'opening', 'opened'],
        answer: 'opens',
      },
      {
        question: 'The bank is ____ the station.',
        options: ['next to', 'opposite', 'between', 'on'],
        answer: 'opposite',
      },
      {
        question: 'We have English ____ 10 am on Thursdays.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'at',
      },
      {
        question: 'I often go to Lake Timsah ____ Friday afternoons.',
        options: ['at', 'in', 'on', 'by'],
        answer: 'on',
      },
      {
        question: 'A: How do I get to the aquarium? — B: Go ____ and turn left.',
        options: ['past', 'straight on', 'between', 'opposite'],
        answer: 'straight on',
      },
      {
        question: 'The market is ____ the restaurant and the park.',
        options: ['between', 'opposite', 'next to', 'at'],
        answer: 'between',
      },
      {
        question: 'The library ____ at 8:30 in the morning.',
        options: ['open', 'opens', 'opening', 'opened'],
        answer: 'opens',
      },
      {
        question: 'The film ____ at nine o’clock.',
        options: ['start', 'starts', 'starting', 'started'],
        answer: 'starts',
      },
      {
        question: 'The train leaves ____ 8:20.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'at',
      },
      {
        question: 'The shop is closed ____ Fridays.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'on',
      },
      {
        question: 'Which is a means of transport?',
        options: ['tram', 'market', 'museum', 'garden'],
        answer: 'tram',
      },
      {
        question: 'Go straight on and then ____ right.',
        options: ['turn', 'go', 'move', 'run'],
        answer: 'turn',
      },
      {
        question: 'The aquarium is ____ the corner.',
        options: ['in', 'at', 'on', 'over'],
        answer: 'on',
      },
      {
        question: 'They visit their grandparents ____ the afternoon.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'in',
      },
      {
        question: 'The platform for the train to Alexandria is number ____.',
        options: ['seven', 'three', 'five', 'eight'],
        answer: 'seven',
      },
      {
        question: 'The botanical garden is full of ____.',
        options: ['books', 'plants', 'cars', 'fish'],
        answer: 'plants',
      },
      {
        question: 'Which preposition is correct? \'The bank is ____ the library.\'',
        options: ['opposite', 'between', 'on', 'under'],
        answer: 'opposite',
      },
      {
        question: 'The library is ____ the cafe and the aquarium.',
        options: ['between', 'next to', 'opposite', 'on'],
        answer: 'between',
      },
      {
        question: 'The train to Luxor ____ at platform 5.',
        options: ['arrives', 'leave', 'leaves', 'arrive'],
        answer: 'leaves',
      },
      {
        question: 'You should go ____ the park to get to the station.',
        options: ['past', 'in', 'at', 'between'],
        answer: 'past',
      },
    ],
  },
];
