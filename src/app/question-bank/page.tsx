import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight, ListChecks, Binary, PencilLine } from 'lucide-react';
import { questionBankData } from '@/lib/question-bank-data';
import Fancy3DButton from '@/components/fancy-3d-button';

const questionTypes = [
  {
    type: 'mcq',
    title: 'Multiple Choice',
    description: `Practice with ${questionBankData.mcq.length} questions.`,
    icon: ListChecks,
    href: '/question-bank/mcq'
  },
  {
    type: 'true_false',
    title: 'True or False',
    description: `Practice with ${questionBankData.true_false.length} questions.`,
    icon: Binary,
    href: '/question-bank/true_false'
  },
  {
    type: 'fill_blank',
    title: 'Fill in the Blank',
    description: `Practice with ${questionBankData.fill_blank.length} questions.`,
    icon: PencilLine,
    href: '/question-bank/fill_blank'
  }
];

export default function QuestionBankPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          Question Bank
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Choose a question type to start practicing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {questionTypes.map(({ type, title, description, icon: Icon, href }) => (
          <Card key={type} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex-row items-center gap-4">
              <Icon className="w-10 h-10 text-primary" />
              <div>
                <CardTitle className="text-2xl font-headline">{title}</CardTitle>
                <CardDescription>
                  {description}
                </CardDescription>
              </div>
            </CardHeader>
            <CardFooter className="mt-auto flex justify-center">
              <Link href={href}>
                <Fancy3DButton variant="primary" size="md" icon={<ArrowRight />}>
                    Start Practice
                </Fancy3DButton>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
