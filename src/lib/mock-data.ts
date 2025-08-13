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
                "Usage": "نستخدمه للتعبير عن الحقائق العامة أو العادات.",
                "Structure": "Subject + base verb (+ s/es مع he/she/it)",
                "Examples": [
                    "The museum opens at 9 am.",
                    "We go to school every day."
                ],
            },
            note: "مع he/she/it نضيف s للفعل. مع باقي الضمائر نستخدم الفعل في صورته الأساسية."
        },
        {
            rule: "Wh- Questions",
            details: {
                "Usage": "للسؤال عن تفاصيل معينة",
                "Words": {
                    "What": "ماذا",
                    "Where": "أين",
                    "When": "متى",
                    "Who": "من",
                    "How": "كيف"
                },
                "Structure": "Wh-word + do/does + subject + base verb?",
                "Examples": [
                    "Where does the bus stop?",
                    "What time do you open?"
                ],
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
                ],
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
                ],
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


export const mockLessons: Lesson[] = [
  { ...unit1Lesson1, id: `unit-${unit1Lesson1.unit}-lesson-${unit1Lesson1.lesson}` },
  { ...unit1Lesson2, id: `unit-${unit1Lesson2.unit}-lesson-${unit1Lesson2.lesson}` },
  { ...unit1Lesson3, id: `unit-${unit1Lesson3.unit}-lesson-${unit1Lesson3.lesson}` },
  // Placeholder lessons for other units to ensure the UI works as expected.
  // In a real application, these would come from a database.
  { unit: 2, lesson: 1, id: 'unit-2-lesson-1', title: 'Placeholder Lesson', grammar: [], vocabulary: [], conversations: [], questions: { mcq: [], true_false: [] } },
  { unit: 3, lesson: 1, id: 'unit-3-lesson-1', title: 'Placeholder Lesson', grammar: [], vocabulary: [], conversations: [], questions: { mcq: [], true_false: [] } },
  { unit: 4, lesson: 1, id: 'unit-4-lesson-1', title: 'Placeholder Lesson', grammar: [], vocabulary: [], conversations: [], questions: { mcq: [], true_false: [] } },
  { unit: 5, lesson: 1, id: 'unit-5-lesson-1', title: 'Placeholder Lesson', grammar: [], vocabulary: [], conversations: [], questions: { mcq: [], true_false: [] } },
  { unit: 6, lesson: 1, id: 'unit-6-lesson-1', title: 'Placeholder Lesson', grammar: [], vocabulary: [], conversations: [], questions: { mcq: [], true_false: [] } },
];
