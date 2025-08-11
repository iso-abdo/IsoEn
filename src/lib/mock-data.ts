import type { Lesson } from '@/types';

const unit1Lesson1: Omit<Lesson, 'id'> = {
    unit: 1,
    lesson: 1,
    title: "Around Town",
    grammar: [
      {
        rule: "Present Simple for Scheduled Events",
        rule_ar: "المضارع البسيط للأحداث المجدولة",
        explanation_en: "We use the Present Simple tense to talk about events that are scheduled or timetabled, such as transport times, opening hours, and lessons. For plural subjects, use the base form of the verb. For singular third person (he/she/it), add 's' or 'es' to the verb.",
        explanation_ar: "نستخدم زمن المضارع البسيط للحديث عن الأحداث التي لها مواعيد ثابتة، مثل مواعيد المواصلات، أوقات العمل، والحصص الدراسية. مع الفاعل الجمع نستخدم الفعل في صورته الأساسية، ومع المفرد الغائب (هو/هي/غير العاقل) نضيف (s) أو (es) للفعل.",
        signal_words_en: ["every day", "every week", "on Mondays", "at 8 am", "always", "usually", "often", "never", "in the morning"],
        signal_words_ar: ["كل يوم", "كل أسبوع", "أيام الإثنين", "الساعة 8 صباحًا", "دائمًا", "عادةً", "غالبًا", "أبدًا", "في الصباح"],
        structure_en: {
          "affirmative": "Subject + Verb(s/es) + Object",
          "negative": "Subject + do/does not + Base Verb + Object",
          "question": "Do/Does + Subject + Base Verb + Object?"
        },
        structure_ar: {
          "affirmative": "الفاعل + الفعل (s/es) + المفعول",
          "negative": "الفاعل + do/does not + الفعل في صورته الأساسية + المفعول",
          "question": "Do/Does + الفاعل + الفعل في صورته الأساسية + المفعول؟"
        },
        examples: [
          {"en": "The train leaves at 8:20.", "ar": "يغادر القطار في الساعة 8:20."},
          {"en": "The museum opens at 9 am.", "ar": "يفتح المتحف في الساعة 9 صباحًا."},
          {"en": "The shop closes at 5 pm.", "ar": "يغلق المتجر في الساعة 5 مساءً."}
        ]
      },
      {
        rule: "Prepositions of Time and Place",
        rule_ar: "حروف الجر الخاصة بالوقت والمكان",
        explanation_en: "Prepositions of time show when something happens. 'On' is used for days and dates, 'at' for specific times, and 'in' for months, years, and parts of the day. Prepositions of place describe where something is: 'next to', 'between', 'opposite', 'on the corner'.",
        explanation_ar: "توضح حروف الجر الخاصة بالوقت متى يحدث الشيء. نستخدم (on) مع الأيام والتواريخ، و(at) مع الأوقات المحددة، و(in) مع الشهور والسنوات وأجزاء اليوم. أما حروف الجر الخاصة بالمكان فتصف موقع الشيء مثل: (next to) بجوار، (between) بين، (opposite) مقابل، (on the corner) على الزاوية.",
        signal_words_en: ["on Friday", "at 10 am", "in July", "next to", "between", "opposite", "on the corner"],
        signal_words_ar: ["يوم الجمعة", "الساعة 10 صباحًا", "في يوليو", "بجوار", "بين", "مقابل", "على الزاوية"],
        structure_en: {
          "time": "Subject + Verb + Preposition of Time + Time expression",
          "place": "Subject + Verb + Preposition of Place + Location"
        },
        structure_ar: {
          "time": "الفاعل + الفعل + حرف الجر الخاص بالوقت + تعبير الوقت",
          "place": "الفاعل + الفعل + حرف الجر الخاص بالمكان + الموقع"
        },
        examples: [
          {"en": "We have English on Thursday at 10 am.", "ar": "لدينا لغة إنجليزية يوم الخميس الساعة 10 صباحًا."},
          {"en": "The bank is opposite the library.", "ar": "البنك مقابل المكتبة."},
          {"en": "The park is next to the school.", "ar": "الحديقة بجوار المدرسة."}
        ]
      }
    ],
    vocabulary: [
      {"en": "museum", "ar": "متحف"},
      {"en": "aquarium", "ar": "حوض أسماك"},
      {"en": "library", "ar": "مكتبة"},
      {"en": "botanical gardens", "ar": "حدائق نباتية"},
      {"en": "station", "ar": "محطة"},
      {"en": "market", "ar": "سوق"},
      {"en": "restaurant", "ar": "مطعم"},
      {"en": "bank", "ar": "بنك"},
      {"en": "sports centre", "ar": "مركز رياضي"},
      {"en": "corner", "ar": "زاوية"}
    ],
    conversations: [
      {"text": "Excuse me, how can I get to the museum?"},
      {"text": "Go straight on, then turn left. The museum is opposite the park."},
      {"text": "Is there a bank near here?"},
      {"text": "Yes, it’s next to the post office."},
      {"text": "What time does the train leave?"},
      {"text": "It leaves at 8:20 from platform 3."}
    ],
    questions: {
      mcq: [
        {"question": "The museum ____ at 9 am.", "options": ["opens", "open", "opening", "opened"], "answer": "opens", "explanation": "With singular subjects in Present Simple, we add 's' to the verb."},
        {"question": "I go swimming ____ the afternoon on Saturdays.", "options": ["on", "at", "in", "by"], "answer": "in", "explanation": "We use 'in' for parts of the day like 'in the afternoon'."},
        {"question": "The train to Port Said ____ this station at 3:15.", "options": ["leave", "leaves", "leaving", "left"], "answer": "leaves", "explanation": "Scheduled events use the Present Simple tense."},
        {"question": "The aquarium is ____ the botanical gardens.", "options": ["next to", "on", "between", "opposite"], "answer": "opposite", "explanation": "'Opposite' means on the other side of something."},
        {"question": "Which sentence is correct?", "options": ["I have English on Thursday at 10 am.", "I have English in Thursday at 10 am.", "I have English by Thursday at 10 am.", "I have English to Thursday at 10 am."], "answer": "I have English on Thursday at 10 am.", "explanation": "We use 'on' with days of the week."},
        {"question": "Where is the bank?", "options": ["It’s next to the aquarium.", "It’s between the museum and the restaurant.", "It’s opposite the library.", "It’s on the corner of the botanical gardens."], "answer": "It’s next to the aquarium.", "explanation": "The text states the bank is next to the post office, which is a location detail."},
        {"question": "The shop ____ at 5 pm every day.", "options": ["close", "closes", "closing", "closed"], "answer": "closes", "explanation": "'Every day' indicates a routine, so we use Present Simple."},
        {"question": "We have English ____ Monday mornings.", "options": ["on", "at", "in", "by"], "answer": "on", "explanation": "Use 'on' for specific days or parts of specific days."},
        {"question": "The park is ____ the school and the market.", "options": ["between", "next to", "opposite", "on"], "answer": "between", "explanation": "'Between' is used for something in the middle of two other things."},
        {"question": "Ismailia is ____ Port Said and Suez.", "options": ["between", "opposite", "next to", "on"], "answer": "between", "explanation": "Ismailia is geographically located between the two cities."},
        {"question": "We have breakfast ____ 7 am.", "options": ["at", "on", "in", "by"], "answer": "at", "explanation": "Use 'at' for specific times."},
        {"question": "The film starts ____ 9 o’clock.", "options": ["in", "at", "on", "by"], "answer": "at", "explanation": "Use 'at' for clock times."},
        {"question": "She goes jogging ____ the morning.", "options": ["at", "in", "on", "by"], "answer": "in", "explanation": "Use 'in' for parts of the day."},
        {"question": "The post office is ____ the bank.", "options": ["next to", "opposite", "between", "on"], "answer": "next to", "explanation": "'Next to' means beside."},
        {"question": "The school is ____ the library.", "options": ["opposite", "next to", "between", "at"], "answer": "opposite", "explanation": "'Opposite' means on the other side from."},
        {"question": "They play football ____ Fridays.", "options": ["on", "at", "in", "by"], "answer": "on", "explanation": "Use 'on' for days of the week."},
        {"question": "My birthday is ____ June 15th.", "options": ["at", "on", "in", "by"], "answer": "on", "explanation": "Use 'on' for specific dates."},
        {"question": "The lesson finishes ____ noon.", "options": ["in", "at", "on", "by"], "answer": "at", "explanation": "We use 'at noon'."},
        {"question": "The library ____ at 8:30 am.", "options": ["opens", "open", "opening", "opened"], "answer": "opens", "explanation": "Scheduled time, so use Present Simple."},
        {"question": "We have lunch ____ the afternoon.", "options": ["on", "at", "in", "by"], "answer": "in", "explanation": "Use 'in' for parts of the day."}
      ],
      true_false: [
          { "question": "'Opposite' means next to something.", "answer": false, "explanation": "'Opposite' means facing across from something, not beside it." },
          { "question": "'Between' is used for one place between two other places.", "answer": true, "explanation": "It shows a position in the middle of two points." },
          { "question": "'Go straight on' means walk in a circle.", "answer": false, "explanation": "It means to continue in the same direction." },
          { "question": "The word 'museum' means متحف in Arabic.", "answer": true, "explanation": "'Museum' is a place where historical and cultural objects are kept." },
          { "question": "'Turn right' means move to the left.", "answer": false, "explanation": "It means to change direction to the right side." }
      ]
    }
};

const unit1Lesson2: Omit<Lesson, 'id'> = {
  unit: 1,
  lesson: 2,
  title: "Asking for and Giving Information",
  grammar: [
      {
          rule: "Present Simple for Facts",
          rule_ar: "المضارع البسيط للحقائق",
          explanation_en: "We use the Present Simple to talk about general facts or habits. With he/she/it, we add -s or -es to the verb. With other pronouns, we use the base form.",
          explanation_ar: "نستخدمه للتعبير عن الحقائق العامة أو العادات. مع he/she/it نضيف s للفعل. مع باقي الضمائر نستخدم الفعل في صورته الأساسية.",
          signal_words_en: ["always", "never", "every day", "often"],
          signal_words_ar: ["دائماً", "أبداً", "كل يوم", "غالباً"],
          structure_en: {
              "affirmative": "Subject + base verb (+s/es for he/she/it)",
              "negative": "Subject + don't/doesn't + base verb",
              "question": "Do/Does + subject + base verb?"
          },
          structure_ar: {
            "affirmative": "الفاعل + الفعل الأساسي (+s/es مع he/she/it)",
            "negative": "الفاعل + don't/doesn't + الفعل الأساسي",
            "question": "Do/Does + الفاعل + الفعل الأساسي؟"
          },
          examples: [
              {"en": "The museum opens at 9 am.", "ar": "يفتح المتحف الساعة 9 صباحاً."},
              {"en": "We go to school every day.", "ar": "نذهب إلى المدرسة كل يوم."}
          ]
      },
      {
          rule: "Wh- Questions",
          rule_ar: "أسئلة Wh-",
          explanation_en: "Used to ask for specific information. Structure: Wh-word + do/does + subject + base verb?",
          explanation_ar: "تستخدم للسؤال عن تفاصيل معينة. التركيب: كلمة Wh- + do/does + فاعل + فعل أساسي؟",
          signal_words_en: ["What", "Where", "When", "Who", "How"],
          signal_words_ar: ["ماذا", "أين", "متى", "من", "كيف"],
          structure_en: {
              "question": "Wh-word + do/does + subject + base verb?"
          },
          structure_ar: {
              "question": "كلمة Wh- + do/does + الفاعل + الفعل الأساسي؟"
          },
          examples: [
              {"en": "Where does the bus stop?", "ar": "أين تقف الحافلة؟"},
              {"en": "What time do you open?", "ar": "في أي وقت تفتحون؟"}
          ]
      }
  ],
  vocabulary: [
      {"en": "timetable", "ar": "جدول مواعيد"},
      {"en": "information", "ar": "معلومات"},
      {"en": "ticket", "ar": "تذكرة"},
      {"en": "open", "ar": "يفتح"},
      {"en": "close", "ar": "يغلق"},
      {"en": "price", "ar": "سعر"},
      {"en": "platform", "ar": "رصيف محطة"},
      {"en": "arrive", "ar": "يصل"},
      {"en": "leave", "ar": "يغادر"},
      {"en": "journey", "ar": "رحلة"}
  ],
  conversations: [
      {"text": "Excuse me, what time does the museum open?"},
      {"text": "It opens at 9 am."},
      {"text": "And what time does it close?"},
      {"text": "At 5 pm."},
      {"text": "How much is the ticket?"},
      {"text": "It’s 20 pounds."}
  ],
  questions: {
      mcq: [
          {
              "question": "The train ____ at 7 o’clock every morning.",
              "options": ["leave", "leaves", "leaving", "left"],
              "answer": "leaves",
              "explanation": "With singular subjects, we add -s to the verb in Present Simple."
          },
          {
              "question": "What time ____ the shop close?",
              "options": ["do", "does", "is", "has"],
              "answer": "does",
              "explanation": "'Does' is used with singular subjects in questions."
          },
          {
              "question": "A: How much is the ticket? B: ____.",
              "options": ["It opens at 9 am", "It’s 20 pounds", "It closes at 5 pm", "It leaves at 7"],
              "answer": "It’s 20 pounds",
              "explanation": "'How much' asks about price."
          },
          {
              "question": "Which word means 'جدول مواعيد'?",
              "options": ["ticket", "platform", "timetable", "price"],
              "answer": "timetable",
              "explanation": "'Timetable' means schedule of times."
          },
          {
              "question": "The opposite of 'arrive' is ____.",
              "options": ["leave", "open", "close", "journey"],
              "answer": "leave",
              "explanation": "'Leave' is the antonym of 'arrive'."
          }
      ],
      true_false: [
          {
              "question": "Present Simple is used for facts and habits.",
              "answer": true,
              "explanation": "It describes routines and general truths."
          },
          {
              "question": "'Where' is used to ask about time.",
              "answer": false,
              "explanation": "'Where' is for place; 'When' is for time."
          },
          {
              "question": "'Does' is used with 'I' in Present Simple questions.",
              "answer": false,
              "explanation": "We use 'do' with I/we/you/they."
          },
          {
              "question": "'Price' means 'سعر'.",
              "answer": true,
              "explanation": "It’s the cost of something."
          },
          {
              "question": "In Present Simple, we always add 's' to the verb.",
              "answer": false,
              "explanation": "Only with he/she/it or singular nouns."
          }
      ]
  }
};

export const mockLessons: Lesson[] = [
  { ...unit1Lesson1, id: `unit-${unit1Lesson1.unit}-lesson-${unit1Lesson1.lesson}` },
  { ...unit1Lesson2, id: `unit-${unit1Lesson2.unit}-lesson-${unit1Lesson2.lesson}` },
];
