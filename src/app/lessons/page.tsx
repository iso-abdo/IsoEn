import { mockLessons } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Lesson } from '@/types';

export default function LessonsPage() {
    const lessonsByUnit: Record<string, Lesson[]> = mockLessons.reduce(
        (acc, lesson) => {
          const unitKey = `Unit ${lesson.unit}`;
          if (!acc[unitKey]) {
            acc[unitKey] = [];
          }
          acc[unitKey].push(lesson);
          return acc;
        },
        {} as Record<string, Lesson[]>
      );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          Our Lessons
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Start your learning journey by picking a lesson below.
        </p>
      </div>

      <div className="space-y-12">
        {Object.entries(lessonsByUnit).map(([unit, lessons]) => (
          <section key={unit}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-6 border-b pb-2">
              {unit}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => (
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
          </section>
        ))}
      </div>
    </div>
  );
}
