import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookText, List, MessagesSquare, ArrowRight } from 'lucide-react';

export default function LessonDetailPage({ params }: { params: { id: string } }) {
  const lesson = mockLessons.find((l) => l.id === params.id);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          {lesson.title}
        </h1>
        <p className="mt-2 text-2xl text-muted-foreground">{lesson.unit}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <BookText className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Grammar</CardTitle>
              <CardDescription>
                Learn the key grammar rules for this lesson.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href={`/lessons/${lesson.id}/grammar`}>
                View Grammar <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <List className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Vocabulary</CardTitle>
              <CardDescription>
                Explore the new words and phrases.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href={`/lessons/${lesson.id}/vocabulary`}>
                View Vocabulary <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <MessagesSquare className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Conversations</CardTitle>
              <CardDescription>
                Practice your conversation skills.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href={`/lessons/${lesson.id}/conversations`}>
                Start Practice <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
