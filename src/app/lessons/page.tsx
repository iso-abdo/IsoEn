import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookCopy } from 'lucide-react';
import Fancy3DButton from '@/components/fancy-3d-button';

const units = Array.from({ length: 6 }, (_, i) => i + 1);
const buttonVariants = ['primary', 'accent', 'sky', 'orange', 'ghost', 'primary'] as const;


export default function LessonsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          Our Lessons
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Choose a unit to start your learning journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {units.map((unit, index) => (
          <Card key={unit} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
             <CardHeader className="flex-row items-center gap-4">
               <BookCopy className="w-10 h-10 text-primary" />
              <div>
                <CardTitle className="text-2xl font-headline">Unit {unit}</CardTitle>
                <CardDescription>
                  Explore the lessons in this unit.
                </CardDescription>
              </div>
            </CardHeader>
            <CardFooter className="mt-auto flex justify-center">
                <Link href={`/lessons/unit/${unit}`}>
                    <Fancy3DButton variant={buttonVariants[index % buttonVariants.length]} size="md" icon={<ArrowRight />}>
                        View Lessons
                    </Fancy3DButton>
                </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
