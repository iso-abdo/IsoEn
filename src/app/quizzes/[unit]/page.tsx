'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import QuizClient from '@/components/quiz-client';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import BackButton from '@/components/back-button';
import { McqQuestion, TrueFalseQuestion } from '@/types';

// Combine question types into a single array with a type identifier
const combineQuestions = (questions: { mcq: McqQuestion[]; true_false: TrueFalseQuestion[] }) => {
    const mcq = questions.mcq.map(q => ({ ...q, type: 'mcq' as const }));
    const tf = questions.true_false.map(q => ({ ...q, type: 'tf' as const }));
    // Simple shuffle, not cryptographically secure
    return [...mcq, ...tf].sort(() => Math.random() - 0.5);
}


export default function QuizPage() {
  const params = useParams();
  const lessonId = params.unit as string;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson || !lesson.questions) {
    notFound();
  }

  const combinedQuestions = combineQuestions(lesson.questions);

  const quiz = {
    id: lesson.id,
    title: `Unit ${lesson.unit} Quiz`,
    questions: combinedQuestions,
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Card className="mb-8">
        <CardHeader className="relative text-center">
            <div className="absolute top-1/2 -translate-y-1/2 left-4">
                <BackButton />
            </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
            {quiz.title}
          </CardTitle>
          <CardDescription className="text-xl">{lesson.title}</CardDescription>
        </CardHeader>
      </Card>
      <QuizClient quiz={quiz} />
    </div>
  );
}
