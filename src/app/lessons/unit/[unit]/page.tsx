import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Lesson } from '@/types';
import BackButton from '@/components/back-button';

export default function UnitPage({ params }: { params: { unit: string } }) {
  const unitNumber = parseInt(params.unit, 10);
  const lessonsForUnit = mockLessons.filter((lesson) => lesson.unit === unitNumber);

  if (isNaN(unitNumber) || unitNumber < 1 || unitNumber > 6) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="relative mb-12 text-center">
        <div className="absolute top-1/2 -translate-y-1/2 left-0">
          <BackButton />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
            Unit {unitNumber}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
            Start your learning journey by picking a lesson below.
          </p>
        </div>
      </div>

      {lessonsForUnit.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lessonsForUnit.map((lesson) => (
            <Card key={lesson.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl font-headline">Lesson {lesson.lesson}: {lesson.title}</CardTitle>
                <CardDescription className="text-lg">Unit {lesson.unit}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button asChild className="w-full">
                  <Link href={`/lessons/${lesson.id}`}>
                    Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center text-muted-foreground">
            <p className="text-xl">No lessons available for this unit yet.</p>
            <p>Check back later!</p>
        </div>
      )}
    </div>
  );
}
