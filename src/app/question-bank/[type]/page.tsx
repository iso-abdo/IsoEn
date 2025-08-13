import { questionBankData } from '@/lib/question-bank-data';
import { notFound } from 'next/navigation';
import QuestionBankClient from '@/components/question-bank-client';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import BackButton from '@/components/back-button';
import type { QuestionBank } from '@/types';

export default function QuestionBankTypePage({ params }: { params: { type: string } }) {
  const { type } = params;

  if (!(type in questionBankData)) {
    notFound();
  }

  const questions = questionBankData[type as keyof QuestionBank];
  const title = type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card className="mb-8">
        <CardHeader className="relative text-center">
            <div className="absolute top-1/2 -translate-y-1/2 left-4">
                <BackButton />
            </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
            {title} Questions
          </CardTitle>
          <CardDescription className="text-xl">Test your general knowledge.</CardDescription>
        </CardHeader>
      </Card>
      <QuestionBankClient questions={questions} type={type as keyof QuestionBank} />
    </div>
  );
}
