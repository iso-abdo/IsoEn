import type { Lesson } from '@/types';

const unit1: Omit<Lesson, 'id'> = {
    unit: 1,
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
                question: "The hospital is ____ the cinema.",
                options: ["next to", "opposite", "on", "under"],
                answer: "opposite",
                explanation: "'Opposite' means facing each other across a street."
            },
            {
                question: "Go ____ on, then turn right.",
                options: ["straight", "opposite", "between", "under"],
                answer: "straight",
                explanation: "'Go straight on' is used to tell someone to keep moving forward."
            },
            {
                question: "The bank is ____ the park and the post office.",
                options: ["between", "next to", "opposite", "under"],
                answer: "between",
                explanation: "'Between' is used when something is in the middle of two places."
            },
            {
                question: "Turn ____ at the traffic lights.",
                options: ["straight", "left", "opposite", "under"],
                answer: "left",
                explanation: "'Turn left' means change direction to the left."
            },
            {
                question: "The supermarket is ____ the corner.",
                options: ["at", "in", "on", "under"],
                answer: "at",
                explanation: "'At the corner' is the correct preposition phrase."
            }
        ],
        "true_false": [
            {
                question: "'Opposite' means next to something.",
                answer: false,
                explanation: "'Opposite' means facing across from something, not beside it."
            },
            {
                question: "'Between' is used for one place between two other places.",
                answer: true,
                explanation: "It shows a position in the middle of two points."
            },
            {
                question: "'Go straight on' means walk in a circle.",
                answer: false,
                explanation: "It means to continue in the same direction."
            },
            {
                question: "The word 'museum' means متحف in Arabic.",
                answer: true,
                explanation: "'Museum' is a place where historical and cultural objects are kept."
            },
            {
                question: "'Turn right' means move to the left.",
                answer: false,
                explanation: "It means to change direction to the right side."
            }
        ]
    }
};

export const mockLessons: Lesson[] = [
  { ...unit1, id: `unit-${unit1.unit}` },
  // Add other units here when they are ready
];
