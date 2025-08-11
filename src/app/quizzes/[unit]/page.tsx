'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import QuizClient from '@/components/quiz-client';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import BackButton from '@/components/back-button';

export default function QuizPage({ params }: { params: { unit: string } }) {
  const lessonId = params.unit;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson || !lesson.quizzes) {
    notFound();
  }

  const quiz = {
    id: lesson.id,
    title: `${lesson.unit} Quiz`,
    questions: lesson.quizzes,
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
