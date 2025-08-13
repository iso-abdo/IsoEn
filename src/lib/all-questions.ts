import { mockLessons } from '@/lib/mock-data';
import { questionBankData } from '@/lib/question-bank-data';
import type { McqQuestion, TrueFalseQuestion, QBMCQQuestion, QBTrueFalseQuestion } from '@/types';

type CombinedQuestion = (McqQuestion & { type: 'mcq' }) | (TrueFalseQuestion & { type: 'tf' });

// Function to convert QB questions to Lesson question format
const convertQbMcqToLessonMcq = (q: QBMCQQuestion): McqQuestion => ({
    ...q,
    explanation: `The correct answer is ${q.answer}.`
});

const convertQbTfToLessonTf = (q: QBTrueFalseQuestion): TrueFalseQuestion => ({
    ...q,
    explanation: `The correct answer is ${q.answer}.`
});


// 1. Get all questions from lessons
const lessonQuestions: CombinedQuestion[] = mockLessons.flatMap(lesson => {
    const mcqs = lesson.questions.mcq.map(q => ({ ...q, type: 'mcq' as const }));
    const tfs = lesson.questions.true_false.map(q => ({ ...q, type: 'tf' as const }));
    return [...mcqs, ...tfs];
});

// 2. Get all questions from question bank and convert them
const questionBankMcqs: McqQuestion[] = questionBankData.mcq.map(convertQbMcqToLessonMcq);
const questionBankTfs: TrueFalseQuestion[] = questionBankData.true_false.map(convertQbTfToLessonTf);

const qbCombinedQuestions: CombinedQuestion[] = [
    ...questionBankMcqs.map(q => ({ ...q, type: 'mcq' as const })),
    ...questionBankTfs.map(q => ({...q, type: 'tf' as const}))
]


// 3. Combine all questions
export const allQuestions: CombinedQuestion[] = [...lessonQuestions, ...qbCombinedQuestions];

// 4. Shuffle function
export const shuffleArray = (array: any[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}
