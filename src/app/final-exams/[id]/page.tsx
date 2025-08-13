'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { allQuestions, shuffleArray } from '@/lib/all-questions';
import QuizClient from '@/components/quiz-client';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import BackButton from '@/components/back-button';
import { McqQuestion, TrueFalseQuestion } from '@/types';

type CombinedQuestion = (McqQuestion & { type: 'mcq' }) | (TrueFalseQuestion & { type: 'tf' });

export default function FinalExamPage() {
  const params = useParams();
  const id = params.id as string;
  const [examQuestions, setExamQuestions] = useState<CombinedQuestion[]>([]);

  useEffect(() => {
    // We shuffle and slice on the client to ensure randomness on each visit
    const shuffled = shuffleArray(allQuestions);
    setExamQuestions(shuffled.slice(0, 40));
  }, []);


  if (examQuestions.length === 0) {
    return (
        <div className="container mx-auto max-w-3xl px-4 py-12 text-center">
            <p>Loading exam questions...</p>
        </div>
    )
  }

  const quiz = {
    id: `final-exam-${id}`,
    title: `Final Exam ${id}`,
    questions: examQuestions,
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
          <CardDescription className="text-xl">First Term Assessment</CardDescription>
        </CardHeader>
      </Card>
      <QuizClient quiz={quiz} />
    </div>
  );
}
