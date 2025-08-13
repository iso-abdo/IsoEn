import { mockLessons } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Fancy3DButton from '@/components/fancy-3d-button';

export default function QuizzesPage() {
  const quizzes = mockLessons.filter(lesson => lesson.questions && (lesson.questions.mcq.length > 0 || lesson.questions.true_false.length > 0));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          Quizzes
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Test your knowledge and see how much you've learned.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quizLesson) => (
          <Card key={quizLesson.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-xl font-headline">Unit {quizLesson.unit} Lesson {quizLesson.lesson} Quiz</CardTitle>
              <CardDescription className="text-lg">{quizLesson.title}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto flex justify-center">
                <Link href={`/quizzes/${quizLesson.id}`}>
                    <Fancy3DButton variant="accent" size="md" icon={<ArrowRight />}>
                        Start Quiz
                    </Fancy3DButton>
                </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
