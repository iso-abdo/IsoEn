import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ClipboardCheck } from 'lucide-react';
import Fancy3DButton from '@/components/fancy-3d-button';

const exams = Array.from({ length: 10 }, (_, i) => i + 1);

export default function FinalExamsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          Final Exams
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Choose an exam to test your knowledge for the first term.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {exams.map((examId) => (
          <Card key={examId} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
             <CardHeader className="flex-row items-center gap-4">
               <ClipboardCheck className="w-10 h-10 text-primary" />
              <div>
                <CardTitle className="text-2xl font-headline">Final Exam {examId}</CardTitle>
                <CardDescription>
                  40 random questions.
                </CardDescription>
              </div>
            </CardHeader>
            <CardFooter className="mt-auto flex justify-center">
              <Link href={`/final-exams/${examId}`}>
                <Fancy3DButton variant="accent" size="md" icon={<ArrowRight />}>
                  Start Exam
                </Fancy3DButton>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
