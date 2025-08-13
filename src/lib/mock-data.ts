
import type { Lesson } from '@/types';

const unit1Lesson1: Omit<Lesson, 'id'> = {
    unit: 1,
    lesson: 1,
    title: "Around the City",
    grammar: [
        {
            rule: "Prepositions of place",
            details: {
                "in": "في - The cat is in the box.",
                "on": "على - The book is on the table.",
                "under": "تحت - The shoes are under the bed.",
                "next to": "بجانب - The bank is next to the school.",
                "between": "بين - The supermarket is between the bank and the park.",
                "opposite": "مقابل - The hospital is opposite the cinema."
            },
            note: "بنستخدم حرف الجر قبل اسم المكان علشان نوضح موقعه."
        },
        {
            rule: "Giving Directions",
            details: {
                "Go straight on": "امشي على طول",
                "Turn left": "لف شمال",
                "Turn right": "لف يمين",
                "Cross the street": "اعبر الشارع",
                "It’s on your left/right": "هي على شمالك / يمينك"
            },
            note: "في الاتجاهات بنستخدم فعل أمر (imperative) لنعطي تعليمات مباشرة."
        }
    ],
    vocabulary: [
        {"english": "museum", "arabic": "متحف"},
        {"english": "hospital", "arabic": "مستشفى"},
        {"english": "post office", "arabic": "مكتب بريد"},
        {"english": "park", "arabic": "حديقة"},
        {"english": "bank", "arabic": "بنك"},
        {"english": "cinema", "arabic": "سينما"},
        {"english": "straight", "arabic": "مستقيم"},
        {"english": "left", "arabic": "يسار"},
        {"english": "right", "arabic": "يمين"},
        {"english": "opposite", "arabic": "مقابل"}
    ],
    conversations: [
        {"text": "Excuse me, how can I get to the museum?"},
        {"text": "Go straight on, then turn left. The museum is opposite the park."},
        {"text": "Where is the nearest post office?"},
        {"text": "It’s next to the bank, opposite the cinema."}
    ],
    questions: {
        mcq: [
            {
                "question": "The hospital is ____ the cinema.",
                "options": ["next to", "opposite", "on", "under"],
                "answer": "opposite",
                "explanation": "'Opposite' means facing each other across a street."
            },
            {
                "question": "Go ____ on, then turn right.",
                "options": ["straight", "opposite", "between", "under"],
                "answer": "straight",
                "explanation": "'Go straight on' is used to tell someone to keep moving forward."
            },
            {
                "question": "The bank is ____ the park and the post office.",
                "options": ["between", "next to", "opposite", "under"],
                "answer": "between",
                "explanation": "'Between' is used when something is in the middle of two places."
            },
            {
                "question": "Turn ____ at the traffic lights.",
                "options": ["straight", "left", "opposite", "under"],
                "answer": "left",
                "explanation": "'Turn left' means change direction to the left."
            },
            {
                "question": "The supermarket is ____ the corner.",
                "options": ["at", "in", "on", "under"],
                "answer": "on",
                "explanation": "'On the corner' is the correct preposition phrase."
            }
        ],
        true_false: [
            {
                "question": "'Opposite' means next to something.",
                "answer": false,
                "explanation": "'Opposite' means facing across from something, not beside it."
            },
            {
                "question": "'Between' is used for one place between two other places.",
                "answer": true,
                "explanation": "It shows a position in the middle of two points."
            },
            {
                "question": "'Go straight on' means walk in a circle.",
                "answer": false,
                "explanation": "It means to continue in the same direction."
            },
            {
                "question": "The word 'museum' means متحف in Arabic.",
                "answer": true,
                "explanation": "'Museum' is a place where historical and cultural objects are kept."
            },
            {
                "question": "'Turn right' means move to the left.",
                "answer": false,
                "explanation": "It means to change direction to the right side."
            }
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
            details: {
                "usage": "نستخدمه للتعبير عن الحقائق العامة أو العادات.",
                "structure": "Subject + base verb (+ s/es مع he/she/it)",
                "examples": [
                    "The museum opens at 9 am.",
                    "We go to school every day."
                ]
            },
             note: "مع he/she/it نضيف s للفعل. مع باقي الضمائر نستخدم الفعل في صورته الأساسية."
        },
        {
            rule: "Wh- Questions",
            details: {
                "usage": "للسؤال عن تفاصيل معينة",
                "words": {
                    "What": "ماذا",
                    "Where": "أين",
                    "When": "متى",
                    "Who": "من",
                    "How": "كيف"
                },
                "structure": "Wh-word + do/does + subject + base verb?",
                "examples": [
                    "Where does the bus stop?",
                    "What time do you open?"
                ]
            },
            note: "نستخدم does مع he/she/it. نستخدم do مع باقي الضمائر. الفعل بعد do/does يكون في صورته الأساسية."
        }
    ],
    vocabulary: [
        {"english": "timetable", "arabic": "جدول مواعيد"},
        {"english": "information", "arabic": "معلومات"},
        {"english": "ticket", "arabic": "تذكرة"},
        {"english": "open", "arabic": "يفتح"},
        {"english": "close", "arabic": "يغلق"},
        {"english": "price", "arabic": "سعر"},
        {"english": "platform", "arabic": "رصيف محطة"},
        {"english": "arrive", "arabic": "يصل"},
        {"english": "leave", "arabic": "يغادر"},
        {"english": "journey", "arabic": "رحلة"}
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

const unit1Lesson3: Omit<Lesson, 'id'> = {
    unit: 1,
    lesson: 3,
    title: "At the Tourist Information Office",
    grammar: [
        {
            rule: "There is / There are",
            details: {
                "usage": "نستخدمها لوصف وجود أشياء أو أماكن.",
                "structure": {
                    "singular": "There is + singular noun",
                    "plural": "There are + plural noun"
                },
                "examples": [
                    "There is a museum in the city.",
                    "There are many parks near my house."
                ]
            },
            note: "نستخدم There is مع المفرد. نستخدم There are مع الجمع."
        },
        {
            rule: "How far / How long",
            details: {
                "usage": {
                    "How far": "للسؤال عن المسافة.",
                    "How long": "للسؤال عن المدة."
                },
                "examples": [
                    "How far is the station from here?",
                    "How long does it take to get there?"
                ]
            },
            note: "نستخدم 'far' مع الأماكن والمسافة. نستخدم 'long' مع الوقت أو المدة."
        }
    ],
    vocabulary: [
        {"english": "map", "arabic": "خريطة"},
        {"english": "brochure", "arabic": "كتيب"},
        {"english": "guide", "arabic": "مرشد"},
        {"english": "distance", "arabic": "مسافة"},
        {"english": "minute", "arabic": "دقيقة"},
        {"english": "hour", "arabic": "ساعة"},
        {"english": "walk", "arabic": "يمشي"},
        {"english": "by bus", "arabic": "بالحافلة"},
        {"english": "near", "arabic": "بالقرب"},
        {"english": "far", "arabic": "بعيد"}
    ],
    conversations: [
        {"text": "Excuse me, is there a museum near here?"},
        {"text": "Yes, there is one next to the park."},
        {"text": "How far is it from here?"},
        {"text": "It’s about a 10-minute walk."},
        {"text": "Do you have a map?"},
        {"text": "Yes, here you are."}
    ],
    questions: {
        mcq: [
            {
                "question": "There ____ a post office near the station.",
                "options": ["is", "are", "be", "was"],
                "answer": "is",
                "explanation": "'There is' is used with singular nouns."
            },
            {
                "question": "There ____ two cinemas in the city centre.",
                "options": ["is", "are", "be", "was"],
                "answer": "are",
                "explanation": "'There are' is used with plural nouns."
            },
            {
                "question": "____ far is the library from here?",
                "options": ["How", "How far", "How long", "Where"],
                "answer": "How far",
                "explanation": "'How far' asks about distance."
            },
            {
                "question": "____ long does it take to walk to the park?",
                "options": ["How", "How far", "How long", "Where"],
                "answer": "How long",
                "explanation": "'How long' asks about time or duration."
            },
            {
                "question": "Which word means 'خريطة'?",
                "options": ["map", "brochure", "guide", "distance"],
                "answer": "map",
                "explanation": "'Map' means a drawing showing the layout of a place."
            }
        ],
        true_false: [
            {
                "question": "'There are' is used with singular nouns.",
                "answer": false,
                "explanation": "We use 'There is' with singular nouns, 'There are' with plural nouns."
            },
            {
                "question": "'How long' asks about time.",
                "answer": true,
                "explanation": "It’s used for duration."
            },
            {
                "question": "A 'brochure' is a large book.",
                "answer": false,
                "explanation": "A brochure is a small booklet for giving information."
            },
            {
                "question": "'Far' means قريب.",
                "answer": false,
                "explanation": "'Far' means بعيد."
            },
            {
                "question": "'Guide' means مرشد in Arabic.",
                "answer": true,
                "explanation": "It refers to a person who shows places to visitors."
            }
        ]
    }
};

const unit2Lesson1: Omit<Lesson, 'id'> = {
    unit: 2,
    lesson: 1,
    title: "Daily Routines & Adverbs of Frequency",
    grammar: [
      {
        rule: "Adverbs of Frequency (always, usually, often, sometimes, rarely, never)",
        details: {
          usage: "بتوضح قد إيه الحاجة بتحصل في العادة.",
          position: "قبل الفعل الرئيسي / بعد فعل to be",
          examples: [
            "I usually have breakfast at 7.",
            "She is often late.",
            "They never watch TV in the morning."
          ]
        },
        note: "تأتي هذه الظروف عادة قبل الفعل الرئيسي (مثل 'eat', 'go') ولكن بعد فعل 'to be' (am, is, are)."
      },
      {
        rule: "Present Simple (المضارع البسيط)",
        details: {
          usage: "للعادات والروتين والحقائق.",
          structure: "Subject + base verb (s/es مع he/she/it)",
          examples: [
            "He goes to school by bus.",
            "We play football on Fridays."
          ]
        },
        note: "نضيف 's' للفعل مع 'he', 'she', 'it'."
      }
    ],
    vocabulary: [
      {"english": "breakfast", "arabic": "فطور"},
      {"english": "usually", "arabic": "عادةً"},
      {"english": "often", "arabic": "غالبًا"},
      {"english": "sometimes", "arabic": "أحيانًا"},
      {"english": "rarely", "arabic": "نادرًا"},
      {"english": "never", "arabic": "أبدًا"},
      {"english": "bus", "arabic": "أوتوبيس"},
      {"english": "late", "arabic": "متأخر"},
      {"english": "early", "arabic": "مبكر"},
      {"english": "routine", "arabic": "روتين"}
    ],
    conversations: [
      {"text": "A: What time do you usually get up?"},
      {"text": "B: I usually get up at six o’clock."},
      {"text": "A: How do you go to school?"},
      {"text": "B: I often go by bus, but I sometimes walk."}
    ],
    questions: {
      mcq: [
        {
          "question": "She ____ gets to school because she lives near.",
          "options": ["always", "never", "rarely", "hardly"],
          "answer": "always",
          "explanation": "'Always' معناها دائمًا، مناسبة مع السبب المذكور."
        },
        {
          "question": "I ____ drink tea in the morning, but not every day.",
          "options": ["always", "never", "often", "rarely"],
          "answer": "often",
          "explanation": "'Often' = غالبًا، أفضل من always/not every day."
        },
        {
          "question": "He ____ his homework after school.",
          "options": ["do", "does", "doing", "done"],
          "answer": "does",
          "explanation": "مع he/she/it نستخدم does في المضارع البسيط."
        },
        {
          "question": "Do you ____ football on Fridays?",
          "options": ["plays", "playing", "play", "played"],
          "answer": "play",
          "explanation": "بعد Do بنستخدم الفعل في صورته الأساسية."
        },
        {
          "question": "They ____ go to the club on weekdays (0%).",
          "options": ["always", "often", "sometimes", "never"],
          "answer": "never",
          "explanation": "'Never' = صفر في المية/أبدًا."
        }
      ],
      true_false: [
        {
          "question": "In Present Simple, we add -s with he/she/it.",
          "answer": true,
          "explanation": "مثال: He plays / She goes."
        },
        {
          "question": "Adverbs of frequency come after the main verb.",
          "answer": false,
          "explanation": "عادةً قبل الفعل الرئيسي: I usually eat. وبعد فعل to be: She is often late."
        },
        {
          "question": "We use 'do' with he/she/it in questions.",
          "answer": false,
          "explanation": "نستخدم 'does' مع he/she/it."
        },
        {
          "question": "'Rarely' means غالبًا.",
          "answer": false,
          "explanation": "'Rarely' = نادرًا."
        },
        {
          "question": "Present Simple is used for habits.",
          "answer": true,
          "explanation": "زي الروتين اليومي."
        }
      ]
    }
};

const unit2Lesson2: Omit<Lesson, 'id'> = {
    unit: 2,
    lesson: 2,
    title: "Present Simple vs Present Continuous",
    grammar: [
      {
        rule: "Present Continuous (المضارع المستمر)",
        details: {
          usage: "أحداث بتحصل دلوقتي/حوالي وقت الكلام أو خطط قريبة.",
          structure: "Subject + am/is/are + verb-ing",
          examples: [
            "She is doing her homework now.",
            "They are playing in the park."
          ]
        },
        note: "يُستخدم للتعبير عن حدث يقع الآن أو خطط مستقبلية قريبة."
      },
      {
        rule: "Present Simple vs Continuous",
        details: {
            "contrast": [
                "Present Simple: عادات/حقائق. e.g., I go to school every day.",
                "Present Continuous: يحدث الآن/حول الآن. e.g., I am going to school now."
              ],
              "signal_words": {
                "simple": ["always", "often", "usually", "every day/week"],
                "continuous": ["now", "right now", "at the moment", "today"]
              }
        },
        note: "المضارع البسيط للروتين والحقائق، والمستمر للأحداث الحالية أو المؤقتة."
      }
    ],
    vocabulary: [
      {"english": "homework", "arabic": "واجب"},
      {"english": "park", "arabic": "حديقة"},
      {"english": "currently", "arabic": "حاليًا"},
      {"english": "right now", "arabic": "الآن حالًا"},
      {"english": "today", "arabic": "اليوم"},
      {"english": "plan", "arabic": "خطة"},
      {"english": "meeting", "arabic": "اجتماع"},
      {"english": "visit", "arabic": "يزور"},
      {"english": "family", "arabic": "عائلة"},
      {"english": "trip", "arabic": "رحلة"}
    ],
    conversations: [
      {"text": "A: What are you doing now?"},
      {"text": "B: I am studying English."},
      {"text": "A: Do you usually study in the morning?"},
      {"text": "B: Yes, I usually study before school."}
    ],
    questions: {
      mcq: [
        {
          "question": "Listen! The teacher ____ to us now.",
          "options": ["talks", "is talking", "talked", "talking"],
          "answer": "is talking",
          "explanation": "وجود now/Listen! → مضارع مستمر."
        },
        {
          "question": "I ____ breakfast at 7 every day.",
          "options": ["am having", "have", "has", "had"],
          "answer": "have",
          "explanation": "روتين يومي → مضارع بسيط."
        },
        {
          "question": "She ____ her aunt today.",
          "options": ["visits", "is visiting", "visited", "visit"],
          "answer": "is visiting",
          "explanation": "حدث مُخطط/مؤقت اليوم → مستمر."
        },
        {
          "question": "They usually ____ TV after dinner.",
          "options": ["watch", "are watching", "watched", "watches"],
          "answer": "watch",
          "explanation": "Usually → مضارع بسيط + قاعدة الجمع بدون s."
        },
        {
          "question": "We ____ to the club right now.",
          "options": ["go", "goes", "are going", "went"],
          "answer": "are going",
          "explanation": "Right now → مضارع مستمر."
        }
      ],
      true_false: [
        {
          "question": "Present Continuous is used with actions happening now.",
          "answer": true,
          "explanation": "زي: She is writing now."
        },
        {
          "question": "Signal word 'every day' points to Present Continuous.",
          "answer": false,
          "explanation": "'Every day' → مضارع بسيط."
        },
        {
          "question": "We form Present Continuous with am/is/are + verb-ing.",
          "answer": true,
          "explanation": "هي البنية الصحيحة."
        },
        {
          "question": "We use 'is' with I in Present Continuous.",
          "answer": false,
          "explanation": "مع I نستخدم am."
        },
        {
          "question": "Some stative verbs like 'know' don't usually take -ing.",
          "answer": true,
          "explanation": "أفعال حالة لا تأتي غالبًا في المستمر."
        }
      ]
    }
};

const unit2Lesson3: Omit<Lesson, 'id'> = {
    unit: 2,
    lesson: 3,
    title: "Countable vs Uncountable & Quantifiers",
    grammar: [
      {
        rule: "Countable & Uncountable Nouns",
        details: {
          usage: "الاسم المعدود له مفرد وجمع، والغير معدود لا يُجمع.",
          examples: [
            "Countable: apple/apples, book/books",
            "Uncountable: water, milk, rice, sugar"
          ]
        },
        note: "الأسماء المعدودة يمكن عدها (one book, two books)، أما غير المعدودة فلا يمكن (water, not two waters)."
      },
      {
        rule: "Quantifiers (much/many/some/any/a lot of)",
        details: {
          usage: {
            "much": "مع غير المعدود في النفي والسؤال",
            "many": "مع المعدود في النفي والسؤال",
            "some": "في الإثبات/العروض والطلبات",
            "any": "في النفي والسؤال",
            "a lot of": "مع المعدود وغير المعدود في الإثبات"
          },
          examples: [
            "How much water do you drink?",
            "How many books do you have?",
            "I have some apples.",
            "I don't have any milk.",
            "We have a lot of homework."
          ]
        },
        note: "'Some' تأتي في الجمل المثبتة، بينما 'any' تأتي في النفي والاستفهام."
      }
    ],
    vocabulary: [
      {"english": "rice", "arabic": "أرز"},
      {"english": "sugar", "arabic": "سكر"},
      {"english": "bottle", "arabic": "زجاجة"},
      {"english": "glass", "arabic": "كوب/كأس"},
      {"english": "loaf", "arabic": "رغيف"},
      {"english": "piece", "arabic": "قطعة"},
      {"english": "few", "arabic": "قليل (للمعدود)"},
      {"english": "little", "arabic": "قليل (لغير المعدود)"},
      {"english": "many", "arabic": "عديد (للمعدود)"},
      {"english": "much", "arabic": "كثير (لغير المعدود)"}
    ],
    conversations: [
      {"text": "A: Do we have any rice?"},
      {"text": "B: Yes, we have a lot of rice but only a few tomatoes."},
      {"text": "A: How much sugar do we need?"},
      {"text": "B: Just a little."}
    ],
    questions: {
      mcq: [
        {
          "question": "How ____ water do you drink every day?",
          "options": ["many", "much", "some", "any"],
          "answer": "much",
          "explanation": "Water غير معدود → much."
        },
        {
          "question": "We don’t have ____ eggs.",
          "options": ["some", "any", "much", "little"],
          "answer": "any",
          "explanation": "في النفي بنستخدم any."
        },
        {
          "question": "She has ____ friends at school.",
          "options": ["little", "few", "much", "any"],
          "answer": "few",
          "explanation": "friends معدود → few."
        },
        {
          "question": "There is ____ milk in the fridge.",
          "options": ["a few", "a little", "many", "few"],
          "answer": "a little",
          "explanation": "milk غير معدود → a little."
        },
        {
          "question": "We have ____ homework today.",
          "options": ["a lot of", "many of", "much of", "few of"],
          "answer": "a lot of",
          "explanation": "تعمل مع المعدود/غير المعدود في الإثبات."
        }
      ],
      "true_false": [
        {
          "question": "Rice is an uncountable noun.",
          "answer": true,
          "explanation": "لا يُجمع عادةً."
        },
        {
          "question": "We use 'many' with uncountable nouns.",
          "answer": false,
          "explanation": "'Many' مع المعدود، و 'much' مع غير المعدود."
        },
        {
          "question": "We use 'some' in offers/requests.",
          "answer": true,
          "explanation": "مثال: Would you like some tea?"
        },
        {
          "question": "Eggs are uncountable.",
          "answer": false,
          "explanation": "Eggs معدود."
        },
        {
          "question": "'A little' is used with uncountable nouns.",
          "answer": true,
          "explanation": "زي milk/sugar."
        }
      ]
    }
};

const unit3Lesson1: Omit<Lesson, 'id'> = {
  unit: 3,
  lesson: 1,
  title: "Past Simple (Regular & Irregular) + Time Expressions",
  grammar: [
    {
      rule: "Past Simple – Affirmative / Negative / Questions",
      details: {
        "usage": "بنستخدم الماضي البسيط للأحداث اللي انتهت في وقت محدد في الماضي.",
        "structures": {
          "affirmative": "Subject + V2 (past) | played, visited / went, saw",
          "negative": "Subject + did not (didn't) + base verb | didn't play",
          "question": "Did + subject + base verb? | Did you visit...?"
        },
        "time_expressions": ["yesterday", "last week/month/year", "two days ago", "in 2019"],
        "examples": [
          "I visited Alexandria last summer.",
          "She didn't go to school yesterday.",
          "Did they see the pyramids two days ago?"
        ]
      },
      note: "الماضي البسيط للأحداث المنتهية في الماضي."
    }
  ],
  vocabulary: [
    {"english": "trip", "arabic": "رحلة"},
    {"english": "station", "arabic": "محطة"},
    {"english": "ticket office", "arabic": "شباك التذاكر"},
    {"english": "arrival", "arabic": "وصول"},
    {"english": "departure", "arabic": "مغادرة"},
    {"english": "platform", "arabic": "رصيف محطة"},
    {"english": "luggage", "arabic": "أمتعة"},
    {"english": "journey", "arabic": "رحلة/مسافة"},
    {"english": "fare", "arabic": "أجرة/ثمن التذكرة"},
    {"english": "schedule", "arabic": "جدول مواعيد"}
  ],
  conversations: [
    {"text": "A: Did you travel last weekend?"},
    {"text": "B: Yes, I went to Luxor and visited the temples."},
    {"text": "A: How was the trip?"},
    {"text": "B: It was great. We arrived at 9 am and spent the day sightseeing."}
  ],
  questions: {
    mcq: [
      {
        "question": "I ____ my grandparents yesterday.",
        "options": ["visit", "visited", "visiting", "visits"],
        "answer": "visited",
        "explanation": "ماضي بسيط مع yesterday → الفعل في صورة الماضي المنتظمة +ed."
      },
      {
        "question": "She ____ go to the museum last week.",
        "options": ["didn't", "doesn't", "wasn't", "hasn't"],
        "answer": "didn't",
        "explanation": "في النفي بالماضي بنستخدم didn't + الفعل الأساسي."
      },
      {
        "question": "____ you buy the tickets two days ago?",
        "options": ["Do", "Did", "Are", "Have"],
        "answer": "Did",
        "explanation": "سؤال في الماضي → Did + base verb."
      },
      {
        "question": "We ____ the train at 8 o’clock and arrived at 10.",
        "options": ["take", "takes", "took", "taken"],
        "answer": "took",
        "explanation": "الفعل غير المنتظم take في الماضي → took."
      },
      {
        "question": "They ____ the museum because it was closed.",
        "options": ["didn't visit", "visited not", "don't visit", "weren't visit"],
        "answer": "didn't visit",
        "explanation": "نفي الماضي: didn't + base verb."
      }
    ],
    true_false: [
      {
        "question": "In Past Simple negative, the verb returns to base form after 'didn't'.",
        "answer": true,
        "explanation": "مثال: didn't go / didn't watch."
      },
      {
        "question": "'Went' is the past of 'go'.",
        "answer": true,
        "explanation": "فعل غير منتظم."
      },
      {
        "question": "We use 'last' and 'ago' with Present Simple.",
        "answer": false,
        "explanation": "بنستخدمها مع الماضي البسيط."
      },
      {
        "question": "In questions with 'Did', the verb takes -ed.",
        "answer": false,
        "explanation": "يرجع للفعل الأساسي: Did you see...?"
      },
      {
        "question": "'Visited' is an irregular verb form.",
        "answer": false,
        "explanation": "visited فعل منتظم (+ed)."
      }
    ]
  }
};

const unit3Lesson2: Omit<Lesson, 'id'> = {
  unit: 3,
  lesson: 2,
  title: "Past Continuous & When/While",
  grammar: [
    {
      rule: "Past Continuous (الماضي المستمر)",
      details: {
        "usage": "حدث كان مستمرًا في نقطة زمنية بالماضي، أو حدث أطول انقطع بحدث أقصر (ماضي بسيط).",
        "structure": "Subject + was/were + verb-ing",
        "signal_words": ["while", "when", "at 7 pm yesterday", "all evening"],
        "examples": [
          "I was waiting at the station at 6 pm.",
          "They were having dinner when the phone rang.",
          "While she was reading, her brother watched TV."
        ]
      },
      note: "يُستخدم لوصف حدث كان مستمرًا في الماضي."
    }
  ],
  vocabulary: [
    {"english": "waiting room", "arabic": "غرفة انتظار"},
    {"english": "announcement", "arabic": "إعلان/تنويه"},
    {"english": "delay", "arabic": "تأخير"},
    {"english": "crowded", "arabic": "مزدحم"},
    {"english": "platform number", "arabic": "رقم الرصيف"},
    {"english": "ticket inspector", "arabic": "مفتش التذاكر"},
    {"english": "miss (a train)", "arabic": "يفوّت (قطار)"},
    {"english": "catch (a train)", "arabic": "يلحق (قطار)"},
    {"english": "rain heavily", "arabic": "تمطر بغزارة"},
    {"english": "suddenly", "arabic": "فجأة"}
  ],
  conversations: [
    {"text": "A: What were you doing at 7 pm yesterday?"},
    {"text": "B: I was waiting for the bus when it started to rain."},
    {"text": "A: Did you catch the bus?"},
    {"text": "B: No, I missed it because it was very crowded."}
  ],
  questions: {
    mcq: [
      {
        "question": "I ____ TV when my friend called.",
        "options": ["watched", "was watching", "am watching", "watch"],
        "answer": "was watching",
        "explanation": "حدث مستمر انقطع باتصال: Past Continuous + Past Simple."
      },
      {
        "question": "They ____ football while it ____ heavily.",
        "options": ["played / rained", "were playing / was raining", "are playing / rains", "play / was raining"],
        "answer": "were playing / was raining",
        "explanation": "while + ماضي مستمر. it → was raining."
      },
      {
        "question": "____ you waiting at the platform at 6?",
        "options": ["Was", "Were", "Did", "Do"],
        "answer": "Were",
        "explanation": "مع you في الماضي المستمر نستخدم were."
      },
      {
        "question": "While she ____ the map, I bought the tickets.",
        "options": ["reads", "read", "was reading", "is reading"],
        "answer": "was reading",
        "explanation": "while + ماضي مستمر."
      },
      {
        "question": "The train ____ when we arrived.",
        "options": ["left", "was leaving", "leaves", "is leaving"],
        "answer": "was leaving",
        "explanation": "حدث كان في طور الحدوث عند الوصول."
      }
    ],
    true_false: [
      {
        "question": "We use 'was/were + verb-ing' to form Past Continuous.",
        "answer": true,
        "explanation": "الصيغة الصحيحة."
      },
      {
        "question": "'When' usually introduces the longer action.",
        "answer": false,
        "explanation": "غالبًا while للأطول، when للقاطع/الأقصر."
      },
      {
        "question": "With 'I', we use 'were' in Past Continuous.",
        "answer": false,
        "explanation": "مع I نستخدم was."
      },
      {
        "question": "Past Continuous can describe background actions in a story.",
        "answer": true,
        "explanation": "يوصف الحالة المستمرة وقت الحدث."
      },
      {
        "question": "We can say: 'I didn't was waiting'.",
        "answer": false,
        "explanation": "النفي الصحيح: wasn't/weren't + verb-ing."
      }
    ]
  }
};

const unit3Lesson3: Omit<Lesson, 'id'> = {
  unit: 3,
  lesson: 3,
  title: "Sequencers & Prepositions of Time",
  grammar: [
    {
      rule: "Sequencers (first, then, after that, finally)",
      details: {
        "usage": "لترتيب الأحداث في حكي أو تعليمات.",
        "examples": [
          "First, buy the tickets. Then, go to platform 3. After that, wait for the announcement. Finally, get on the train."
        ]
      },
      note: "تستخدم لترتيب الأحداث في قصة أو تعليمات."
    },
    {
      rule: "Prepositions of Time (in / on / at)",
      details: {
        "in": "شهور/سنوات/فترات طويلة: in 2020, in July, in the morning",
        "on": "أيام/تواريخ: on Monday, on 5th May",
        "at": "أوقات محددة/الظهيرة/الليل: at 6 o’clock, at noon, at night",
        "examples": [
          "The train leaves at 7:30.",
          "We travelled in August.",
          "Our trip was on Friday."
        ]
      },
      note: " حروف الجر للوقت."
    }
  ],
  vocabulary: [
    {"english": "first", "arabic": "أولًا"},
    {"english": "then", "arabic": "ثم"},
    {"english": "after that", "arabic": "بعد ذلك"},
    {"english": "finally", "arabic": "أخيرًا"},
    {"english": "noon", "arabic": "الظهيرة"},
    {"english": "midnight", "arabic": "منتصف الليل"},
    {"english": "weekend", "arabic": "عطلة نهاية الأسبوع"},
    {"english": "timetable", "arabic": "جدول مواعيد"},
    {"english": "route", "arabic": "مسار/طريق"},
    {"english": "reservation", "arabic": "حجز"}
  ],
  conversations: [
    {"text": "A: When does the train to Aswan leave?"},
    {"text": "B: It leaves at 7:30. First, go to platform 4, then wait for the announcement."},
    {"text": "A: Thanks! I’ll make a reservation now."},
    {"text": "B: You’re welcome."}
  ],
  questions: {
    mcq: [
      {
        "question": "____, check the timetable. ____, buy your ticket.",
        "options": ["Finally / Then", "First / Then", "Then / First", "After that / First"],
        "answer": "First / Then",
        "explanation": "الترتيب المنطقي: First ثم Then."
      },
      {
        "question": "We travelled ____ July and returned ____ Monday.",
        "options": ["on / at", "in / on", "at / in", "on / in"],
        "answer": "in / on",
        "explanation": "in + الشهور، on + الأيام."
      },
      {
        "question": "The bus arrives ____ 9 pm.",
        "options": ["in", "on", "at", "to"],
        "answer": "at",
        "explanation": "at + الوقت المحدد."
      },
      {
        "question": "____, we got on the train; ____, we found our seats.",
        "options": ["After that / First", "First / Then", "Finally / Then", "Then / Finally"],
        "answer": "First / Then",
        "explanation": "سرد أحداث متتابعة."
      },
      {
        "question": "We stayed at the hotel ____ the weekend.",
        "options": ["on", "in", "at", "to"],
        "answer": "at",
        "explanation": "شائع: at the weekend (لهجات أخرى on)."
      }
    ],
    true_false: [
      {
        "question": "Use 'in' with months and years.",
        "answer": true,
        "explanation": "in July / in 2024."
      },
      {
        "question": "Use 'on' with times like 7 o’clock.",
        "answer": false,
        "explanation": "نستخدم at مع الوقت."
      },
      {
        "question": "Sequencers help to order events.",
        "answer": true,
        "explanation": "first / then / after that / finally."
      },
      {
        "question": "'At midnight' is correct.",
        "answer": true,
        "explanation": "تعبير وقت محدد."
      },
      {
        "question": "We say 'on the weekend' only.",
        "answer": false,
        "explanation": "في الإنجليزية البريطانية: at the weekend."
      }
    ]
  }
};

const unit4Lesson1: Omit<Lesson, 'id'> = {
    unit: 4,
    lesson: 1,
    title: "Future Plans & Predictions (be going to / will)",
    grammar: [
        {
          rule: "Be going to (intentions & plans)",
          details: {
            "usage": "للنوايا والخطط المسبقة، وللتنبؤ المبني على دليل واضح.",
            "structure": "Subject + am/is/are + going to + base verb",
            "examples": [
              "I am going to visit my uncle this weekend.",
              "Look at the clouds! It is going to rain."
            ]
          },
          note: "للنوايا والخطط المسبقة."
        },
        {
          rule: "Will (instant decisions / promises / predictions)",
          details: {
            "usage": "قرارات لحظية، وعود، عَروض مساعدة، وتنبؤات عامة.",
            "structure": "Subject + will + base verb",
            "examples": [
              "I will help you with your homework.",
              "I think Egypt will win the match."
            ]
          },
          note: "للقرارات اللحظية والتنبؤات العامة."
        },
        {
          rule: "Future time expressions",
          details: {
            "list": ["tomorrow", "next week/month/year", "soon", "in the future", "this evening"]
          },
          note: "تعبيرات زمنية تستخدم مع المستقبل."
        }
      ],
      vocabulary: [
        {"english": "plan", "arabic": "خطة"},
        {"english": "intention", "arabic": "نية"},
        {"english": "prediction", "arabic": "تنبؤ"},
        {"english": "promise", "arabic": "وعد"},
        {"english": "decision", "arabic": "قرار"},
        {"english": "schedule", "arabic": "جدول"},
        {"english": "soon", "arabic": "قريبًا"},
        {"english": "later", "arabic": "لاحقًا"},
        {"english": "this evening", "arabic": "هذا المساء"},
        {"english": "in the future", "arabic": "في المستقبل"}
      ],
      conversations: [
        {"text": "A: What are you going to do this evening?"},
        {"text": "B: I’m going to study science. And you?"},
        {"text": "A: I think I will watch a documentary."},
        {"text": "B: Great! I will send you the link."}
      ],
      questions: {
        mcq: [
          {
            "question": "Look at those dark clouds! It ____ soon.",
            "options": ["will rain", "is going to rain", "rains", "is raining"],
            "answer": "is going to rain",
            "explanation": "تنبؤ مبني على دليل واضح (غيوم)."
          },
          {
            "question": "I forgot my pen. — Don’t worry, I ____ lend you one.",
            "options": ["am going to", "will", "am", "going to"],
            "answer": "will",
            "explanation": "قرار لحظي/عرض مساعدة → will."
          },
          {
            "question": "She ____ visit her grandmother next Friday (plan).",
            "options": ["is going to", "will", "goes to", "is"],
            "answer": "is going to",
            "explanation": "خطة محددة مسبقًا → going to."
          },
          {
            "question": "They think our team ____ the match.",
            "options": ["is going to wins", "will win", "wins", "is winning"],
            "answer": "will win",
            "explanation": "تنبؤ عام بدون دليل مباشر → will + base verb."
          },
          {
            "question": "____ you help me with this exercise? — Sure.",
            "options": ["Are", "Do", "Will", "Did"],
            "answer": "Will",
            "explanation": "طلب مساعدة في المستقبل → Will you ...?"
          }
        ],
        "true_false": [
          {
            "question": "We use 'going to' for plans decided before speaking.",
            "answer": true,
            "explanation": "صح، للنوايا والخطط المسبقة."
          },
          {
            "question": "Negative of 'will' is 'won't'.",
            "answer": true,
            "explanation": "will not = won't."
          },
          {
            "question": "After 'going to' we add '-ing'.",
            "answer": false,
            "explanation": "بيجي بعدها الفعل في صورته الأساسية."
          },
          {
            "question": "'Tomorrow' is a future time expression.",
            "answer": true,
            "explanation": "تعبير زمني للمستقبل."
          },
          {
            "question": "We must always use 'will' for the future.",
            "answer": false,
            "explanation": "في بدائل: going to / Present Continuous للمواعيد."
          }
        ]
      }
};

const unit4Lesson2: Omit<Lesson, 'id'> = {
    unit: 4,
    lesson: 2,
    title: "Advice & Obligation (should / must / have to) + Health",
    grammar: [
        {
          rule: "Should / Shouldn't (advice)",
          details: {
            "usage": "للنصيحة والاقتراح.",
            "structure": "Subject + should/shouldn't + base verb",
            "examples": [
              "You should drink more water.",
              "You shouldn't eat too much sugar."
            ]
          },
          note: "للنصيحة والاقتراح."
        },
        {
          rule: "Must / Mustn't (strong obligation/prohibition)",
          details: {
            "usage": "ضرورة قوية أو منع صارم.",
            "examples": [
              "You must wear a seat belt.",
              "You mustn't use your phone while driving."
            ]
          },
          note: "للضرورة القوية والمنع الصارم."
        },
        {
          rule: "Have to / Don't have to (external rule / lack of necessity)",
          details: {
            "usage": "قواعد خارجية/ضرورة عامة، وغياب الضرورة في النفي.",
            "examples": [
              "We have to wear uniforms at school.",
              "You don't have to come early on Friday."
            ]
          },
          note: "للقواعد الخارجية وغياب الضرورة."
        }
      ],
      vocabulary: [
        {"english": "healthy", "arabic": "صحي"},
        {"english": "exercise", "arabic": "تمرين/يمارس الرياضة"},
        {"english": "balanced diet", "arabic": "نظام غذائي متوازن"},
        {"english": "vegetables", "arabic": "خضروات"},
        {"english": "fruit", "arabic": "فاكهة"},
        {"english": "sugar", "arabic": "سكر"},
        {"english": "fat", "arabic": "دهون"},
        {"english": "sleep", "arabic": "نوم/ينام"},
        {"english": "rest", "arabic": "راحة"},
        {"english": "doctor's advice", "arabic": "نصيحة الطبيب"}
      ],
      conversations: [
        {"text": "A: I feel tired these days."},
        {"text": "B: You should sleep earlier and do some exercise."},
        {"text": "A: Do I have to stop eating sweets?"},
        {"text": "B: You don't have to stop completely, but you mustn't eat too much."}
      ],
      questions: {
        mcq: [
          {
            "question": "You ____ drink enough water every day (advice).",
            "options": ["must", "should", "have to", "will"],
            "answer": "should",
            "explanation": "نصيحة عامة → should."
          },
          {
            "question": "Students ____ wear the school uniform (rule).",
            "options": ["should", "must", "don't have to", "won't"],
            "answer": "must",
            "explanation": "التزام قوي/قاعدة."
          },
          {
            "question": "You ____ eat here. It's forbidden.",
            "options": ["must", "should", "mustn't", "don't have to"],
            "answer": "mustn't",
            "explanation": "منع صريح."
          },
          {
            "question": "We ____ bring our books tomorrow; it's a holiday.",
            "options": ["must", "don't have to", "should", "mustn't"],
            "answer": "don't have to",
            "explanation": "لا توجد ضرورة."
          },
          {
            "question": "Which word means 'نظام غذائي متوازن'?",
            "options": ["balanced diet", "exercise", "rest", "fat"],
            "answer": "balanced diet",
            "explanation": "المعنى الصحيح."
          }
        ],
        "true_false": [
          {
            "question": "Mustn't means it's strongly prohibited.",
            "answer": true,
            "explanation": "صحيح."
          },
          {
            "question": "Should is stronger than must.",
            "answer": false,
            "explanation": "must أقوى من should."
          },
          {
            "question": "'Don't have to' means it's not necessary.",
            "answer": true,
            "explanation": "غياب الضرورة."
          },
          {
            "question": "We use 'to' after should.",
            "answer": false,
            "explanation": "should + base verb بدون to."
          },
          {
            "question": "A balanced diet includes vegetables and fruit.",
            "answer": true,
            "explanation": "صحيح."
          }
        ]
      }
};

const unit4Lesson3: Omit<Lesson, 'id'> = {
    unit: 4,
    lesson: 3,
    title: "Comparatives & Superlatives + Too/Enough",
    grammar: [
        {
          rule: "Comparatives & Superlatives (short adjectives)",
          details: {
            "comparative": "adj + -er + than (taller than, faster than)",
            "superlative": "the + adj + -est (the tallest, the fastest)",
            "examples": [
              "My bike is faster than yours.",
              "Ali is the tallest in the class."
            ]
          },
          note: "للمقارنة والتفضيل للصفات القصيرة."
        },
        {
          rule: "Comparatives & Superlatives (long adjectives)",
          details: {
            "comparative": "more + adjective + than (more interesting than)",
            "superlative": "the most + adjective (the most interesting)",
            "examples": [
              "This book is more useful than that one.",
              "Math is the most difficult subject for me."
            ]
          },
          note: "للمقارنة والتفضيل للصفات الطويلة."
        },
        {
          rule: "Too / Enough",
          details: {
            "usage": [
              "too + adj/adv + (to + verb): أكثر من اللازم/سالب: It's too cold to swim.",
              "adj/adv + enough + (to + verb): كفاية/موجب: It's warm enough to play."
            ]
          },
          note: "للتعبير عن الزيادة أو الكفاية."
        }
      ],
      vocabulary: [
        {"english": "healthy", "arabic": "صحي"},
        {"english": "fit", "arabic": "رياضي/سليم"},
        {"english": "strong", "arabic": "قوي"},
        {"english": "weak", "arabic": "ضعيف"},
        {"english": "fast", "arabic": "سريع"},
        {"english": "slow", "arabic": "بطيء"},
        {"english": "difficult", "arabic": "صعب"},
        {"english": "easy", "arabic": "سهل"},
        {"english": "useful", "arabic": "مفيد"},
        {"english": "comfortable", "arabic": "مريح"}
      ],
      conversations: [
        {"text": "A: Which sport is more popular, football or basketball?"},
        {"text": "B: Football is more popular. It's the most watched sport here."},
        {"text": "A: This bag is too heavy to carry."},
        {"text": "B: Take the smaller one. It's light enough for you."}
      ],
      questions: {
        mcq: [
          {
            "question": "Ahmed is ____ than Omar.",
            "options": ["tall", "taller", "the tallest", "more tall"],
            "answer": "taller",
            "explanation": "صفة قصيرة + er + than."
          },
          {
            "question": "This is ____ comfortable chair in the room.",
            "options": ["more", "the most", "most", "the more"],
            "answer": "the most",
            "explanation": "superlative مع صفة طويلة."
          },
          {
            "question": "The water is ____ cold to swim.",
            "options": ["enough", "too", "more", "very"],
            "answer": "too",
            "explanation": "too + adj + to do."
          },
          {
            "question": "Is this bag light ____ to carry?",
            "options": ["too", "so", "enough", "very"],
            "answer": "enough",
            "explanation": "adj + enough."
          },
          {
            "question": "Math is ____ than English for me.",
            "options": ["difficult", "more difficult", "the most difficult", "too difficult"],
            "answer": "more difficult",
            "explanation": "صفة طويلة → more + adj + than."
          }
        ],
        "true_false": [
          {
            "question": "We use 'more' with long adjectives for comparatives.",
            "answer": true,
            "explanation": "زي: more comfortable."
          },
          {
            "question": "We say 'more tall than'.",
            "answer": false,
            "explanation": "الصح: taller than."
          },
          {
            "question": "'The biggest' is a superlative.",
            "answer": true,
            "explanation": "the + adj + est."
          },
          {
            "question": "'Too' often has a negative meaning (excess).",
            "answer": true,
            "explanation": "يعني أكثر من اللازم."
          },
          {
            "question": "We must always use 'than' with superlatives.",
            "answer": false,
            "explanation": "superlative غالبًا مع the + in/of."
          }
        ]
      }
};

const unit5Lesson1: Omit<Lesson, 'id'> = {
    unit: 5,
    lesson: 1,
    title: "Fruits and Vegetables",
    grammar: [
        {
            rule: "Countable and Uncountable Nouns",
            details: {
                "Explanation": "Countable nouns are things we can count (apples, bananas). Uncountable nouns are things we cannot count (rice, milk).",
                "Structure (Countable)": "many / a few + plural noun",
                "Structure (Uncountable)": "much / a little + uncountable noun",
                "examples": [
                    "I bought many apples.",
                    "We need a little sugar."
                ]
            },
            note: "الأسماء المعدودة هي أشياء يمكن عدها. الأسماء غير المعدودة هي أشياء لا يمكن عدها."
        }
    ],
    vocabulary: [
        { "english": "apple", "arabic": "تفاح" },
        { "english": "banana", "arabic": "موز" },
        { "english": "tomato", "arabic": "طماطم" },
        { "english": "cucumber", "arabic": "خيار" },
        { "english": "potato", "arabic": "بطاطس" },
        { "english": "rice", "arabic": "أرز" },
        { "english": "milk", "arabic": "حليب" },
        { "english": "sugar", "arabic": "سكر" }
    ],
    conversations: [
        { "text": "How much sugar do you want?" },
        { "text": "Just a little, please." }
    ],
    questions: {
        mcq: [
            { "question": "I have ____ oranges in the basket.", "options": ["many", "much", "a little", "some"], "answer": "many", "explanation": "Oranges are countable, so we use 'many'." },
            { "question": "We need ____ water for the tea.", "options": ["a few", "many", "a little", "some"], "answer": "a little", "explanation": "Water is uncountable, so we use 'a little'." }
        ],
        true_false: []
    }
};

const unit5Lesson2: Omit<Lesson, 'id'> = {
    unit: 5,
    lesson: 2,
    title: "Asking Prices",
    grammar: [
        {
            rule: "How much / How many",
            details: {
                "Explanation": "'How much' is used with uncountable nouns, and 'How many' is used with countable nouns.",
                "Structure (Uncountable)": "How much + uncountable noun + verb?",
                "Structure (Countable)": "How many + plural noun + verb?",
                "examples": [
                    "How much rice do we need?",
                    "How many eggs are there?"
                ]
            },
            note: "نستخدم 'How much' مع الأسماء غير المعدودة، و'How many' مع الأسماء المعدودة."
        }
    ],
    vocabulary: [
        { "english": "price", "arabic": "سعر" },
        { "english": "cost", "arabic": "تكلفة" },
        { "english": "cheap", "arabic": "رخيص" },
        { "english": "expensive", "arabic": "غالي" },
        { "english": "bargain", "arabic": "صفقة" },
        { "english": "money", "arabic": "مال" },
        { "english": "coin", "arabic": "عملة معدنية" },
        { "english": "note", "arabic": "ورقة نقدية" }
    ],
    conversations: [
        { "text": "How much does this cost?" },
        { "text": "It costs ten pounds." }
    ],
    questions: {
        mcq: [
            { "question": "____ bread do you need?", "options": ["How many", "How much"], "answer": "How much", "explanation": "Bread is typically treated as uncountable." },
            { "question": "____ apples are in the basket?", "options": ["How many", "How much"], "answer": "How many", "explanation": "Apples are countable." }
        ],
        true_false: []
    }
};

const unit5Lesson3: Omit<Lesson, 'id'> = {
    unit: 5,
    lesson: 3,
    title: "Buying and Selling",
    grammar: [
        {
            rule: "There is / There are",
            details: {
                "Explanation": "'There is' is used with singular countable and uncountable nouns. 'There are' is used with plural countable nouns.",
                "Structure (Singular/Uncountable)": "There is + noun",
                "Structure (Plural)": "There are + plural noun",
                "examples": [
                    "There is a shop near my house.",
                    "There are many people in the market."
                ]
            },
            note: "نستخدم 'There is' مع الأسماء المفردة وغير المعدودة. نستخدم 'There are' مع الأسماء الجمع المعدودة."
        }
    ],
    vocabulary: [
        { "english": "shop", "arabic": "متجر" },
        { "english": "customer", "arabic": "زبون" },
        { "english": "seller", "arabic": "بائع" },
        { "english": "cashier", "arabic": "أمين الصندوق" },
        { "english": "product", "arabic": "منتج" },
        { "english": "market", "arabic": "سوق" },
        { "english": "basket", "arabic": "سلة" },
        { "english": "bag", "arabic": "حقيبة" }
    ],
    conversations: [
        { "text": "There are many shops in the market." },
        { "text": "There is a new bakery on the corner." }
    ],
    questions: {
        mcq: [
            { "question": "____ a new shop in town.", "options": ["There is", "There are"], "answer": "There is", "explanation": "'A new shop' is singular, so we use 'There is'." },
            { "question": "____ many shops in this street.", "options": ["There is", "There are"], "answer": "There are", "explanation": "'Many shops' is plural, so we use 'There are'." }
        ],
        "true_false": []
    }
};

const unit6Lesson1: Omit<Lesson, 'id'> = {
    unit: 6,
    lesson: 1,
    title: "Types of Transport",
    grammar: [
        {
            rule: "Present Simple for Routines",
            details: {
                "usage": "We use the present simple to talk about routines and habits.",
                "structure": "Subject + base verb (+ s/es for he/she/it)",
                 "examples": [
                    "I usually take the bus to work.",
                    "She doesn’t drive to school."
                ]
            },
            note: "نستخدم المضارع البسيط للحديث عن العادات والروتين اليومي."
        }
    ],
    vocabulary: [
        { "english": "bus", "arabic": "حافلة" },
        { "english": "train", "arabic": "قطار" },
        { "english": "car", "arabic": "سيارة" },
        { "english": "bicycle", "arabic": "دراجة" },
        { "english": "motorbike", "arabic": "دراجة نارية" },
        { "english": "airplane", "arabic": "طائرة" },
        { "english": "taxi", "arabic": "تاكسي" },
        { "english": "boat", "arabic": "قارب" }
    ],
    conversations: [
        { "text": "I usually take the bus to work." },
        { "text": "She drives her car to school." }
    ],
    questions: {
        mcq: [
            { "question": "He ____ to work by train every day.", "options": ["go", "goes", "going", "went"], "answer": "goes", "explanation": "Present simple with 'he' requires '-es'." },
            { "question": "I ____ ride my bike to school.", "options": ["usually", "goes", "went", "am"], "answer": "usually", "explanation": "'Usually' is an adverb of frequency used with present simple." }
        ],
        true_false: []
    }
};

const unit6Lesson2: Omit<Lesson, 'id'> = {
    unit: 6,
    lesson: 2,
    title: "Asking for Directions",
    grammar: [
        {
            rule: "Imperatives for Directions",
            details: {
                "usage": "We use the imperative form to give directions or instructions.",
                "structure": "Base verb + object",
                "examples": [
                    "Turn right at the traffic lights.",
                    "Don’t cross the road here."
                ]
            },
            note: "نستخدم صيغة الأمر لإعطاء التوجيهات أو التعليمات."
        }
    ],
    vocabulary: [
        { "english": "straight", "arabic": "مستقيم" },
        { "english": "left", "arabic": "يسار" },
        { "english": "right", "arabic": "يمين" },
        { "english": "intersection", "arabic": "تقاطع" },
        { "english": "traffic lights", "arabic": "إشارة مرور" },
        { "english": "road", "arabic": "طريق" },
        { "english": "bridge", "arabic": "جسر" },
        { "english": "corner", "arabic": "زاوية" }
    ],
    conversations: [
        { "text": "Go straight and then turn right." },
        { "text": "Don’t cross the street here." }
    ],
    questions: {
        mcq: [
            { "question": "____ left at the next corner.", "options": ["Turn", "Go", "Cross", "Stop"], "answer": "Turn", "explanation": "'Turn' is the correct imperative verb here." },
            { "question": "Don’t ____ the road here.", "options": ["go", "cross", "stop", "turn"], "answer": "cross", "explanation": "'Cross the road' is a common collocation." }
        ],
        true_false: []
    }
};

const unit6Lesson3: Omit<Lesson, 'id'> = {
    unit: 6,
    lesson: 3,
    title: "At the Airport",
    grammar: [
        {
            rule: "Present Continuous for Current Actions",
            details: {
                "usage": "We use the present continuous to talk about actions happening now.",
                "structure": "Subject + am/is/are + verb-ing",
                "examples": [
                    "I am waiting for my flight.",
                    "They are checking in at the counter."
                ]
            },
            note: "نستخدم المضارع المستمر للحديث عن الأفعال التي تحدث الآن."
        }
    ],
    vocabulary: [
        { "english": "flight", "arabic": "رحلة جوية" },
        { "english": "check-in", "arabic": "تسجيل الوصول" },
        { "english": "boarding pass", "arabic": "بطاقة الصعود" },
        { "english": "luggage", "arabic": "أمتعة" },
        { "english": "passport", "arabic": "جواز سفر" },
        { "english": "security check", "arabic": "فحص أمني" },
        { "english": "gate", "arabic": "بوابة" },
        { "english": "departure", "arabic": "مغادرة" }
    ],
    conversations: [
        { "text": "I am waiting for my flight." },
        { "text": "They are boarding the plane now." }
    ],
    questions: {
        mcq: [
            { "question": "I ____ waiting for my flight now.", "options": ["am", "is", "are", "be"], "answer": "am", "explanation": "With 'I', we use 'am' in the present continuous." },
            { "question": "They ____ boarding the plane.", "options": ["am", "is", "are", "be"], "answer": "are", "explanation": "With 'they', we use 'are' in the present continuous." }
        ],
        true_false: []
    }
};


export const mockLessons: Lesson[] = [
  { ...unit1Lesson1, id: `unit-${unit1Lesson1.unit}-lesson-${unit1Lesson1.lesson}` },
  { ...unit1Lesson2, id: `unit-${unit1Lesson2.unit}-lesson-${unit1Lesson2.lesson}` },
  { ...unit1Lesson3, id: `unit-${unit1Lesson3.unit}-lesson-${unit1Lesson3.lesson}` },
  { ...unit2Lesson1, id: `unit-${unit2Lesson1.unit}-lesson-${unit2Lesson1.lesson}` },
  { ...unit2Lesson2, id: `unit-${unit2Lesson2.unit}-lesson-${unit2Lesson2.lesson}` },
  { ...unit2Lesson3, id: `unit-${unit2Lesson3.unit}-lesson-${unit2Lesson3.lesson}` },
  { ...unit3Lesson1, id: `unit-${unit3Lesson1.unit}-lesson-${unit3Lesson1.lesson}` },
  { ...unit3Lesson2, id: `unit-${unit3Lesson2.unit}-lesson-${unit3Lesson2.lesson}` },
  { ...unit3Lesson3, id: `unit-${unit3Lesson3.unit}-lesson-${unit3Lesson3.lesson}` },
  { ...unit4Lesson1, id: `unit-${unit4Lesson1.unit}-lesson-${unit4Lesson1.lesson}` },
  { ...unit4Lesson2, id: `unit-${unit4Lesson2.unit}-lesson-${unit4Lesson2.lesson}` },
  { ...unit4Lesson3, id: `unit-${unit4Lesson3.unit}-lesson-${unit4Lesson3.lesson}` },
  { ...unit5Lesson1, id: `unit-${unit5Lesson1.unit}-lesson-${unit5Lesson1.lesson}` },
  { ...unit5Lesson2, id: `unit-${unit5Lesson2.unit}-lesson-${unit5Lesson2.lesson}` },
  { ...unit5Lesson3, id: `unit-${unit5Lesson3.unit}-lesson-${unit5Lesson3.lesson}` },
  { ...unit6Lesson1, id: `unit-${unit6Lesson1.unit}-lesson-${unit6Lesson1.lesson}` },
  { ...unit6Lesson2, id: `unit-${unit6Lesson2.unit}-lesson-${unit6Lesson2.lesson}` },
  { ...unit6Lesson3, id: `unit-${unit6Lesson3.unit}-lesson-${unit6Lesson3.lesson}` },
];

    


    