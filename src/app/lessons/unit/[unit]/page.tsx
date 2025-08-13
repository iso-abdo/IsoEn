import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Lesson } from '@/types';
import BackButton from '@/components/back-button';
import Fancy3DButton from '@/components/fancy-3d-button';

const buttonVariants = ['primary', 'accent', 'sky', 'orange', 'ghost', 'primary'] as const;

export default function UnitPage({ params }: { params: { unit: string } }) {
  const unitNumber = parseInt(params.unit, 10);
  const lessonsForUnit = mockLessons.filter((lesson) => lesson.unit === unitNumber);

  if (isNaN(unitNumber) || unitNumber < 1 || unitNumber > 6) {
    notFound();
  }

  const unitColor = buttonVariants[(unitNumber - 1) % buttonVariants.length];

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
              <CardFooter className="mt-auto flex justify-center">
                <Link href={`/lessons/${lesson.id}`}>
                    <Fancy3DButton variant={unitColor} size="md" icon={<ArrowRight />}>
                        Start Lesson
                    </Fancy3DButton>
                </Link>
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
