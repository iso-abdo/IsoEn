import { mockQuizzes } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import QuizClient from '@/components/quiz-client';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuizPage({ params }: { params: { unit: string } }) {
  const quiz = mockQuizzes.find((q) => q.id === params.unit);

  if (!quiz) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
            {quiz.title_en}
          </CardTitle>
          <CardDescription className="text-center font-arabic text-xl">{quiz.title_ar}</CardDescription>
        </CardHeader>
      </Card>
      <QuizClient quiz={quiz} />
    </div>
  );
}
