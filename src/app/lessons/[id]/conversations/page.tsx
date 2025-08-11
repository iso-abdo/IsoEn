'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import BackButton from '@/components/back-button';

export default function LessonConversationsPage() {
  const params = useParams();
  const lessonId = params.id as string;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson || !lesson.conversations) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="relative mb-12 text-center">
         <div className="absolute top-1/2 -translate-y-1/2 left-0">
            <BackButton />
        </div>
        <div>
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
            {lesson.title}: Conversations
            </h1>
            <p className="mt-2 text-2xl text-muted-foreground">Unit {lesson.unit}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Conversation Practice</CardTitle>
          <CardDescription>Read the sentences and practice your comprehension.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {lesson.conversations.map((item, index) => (
              <li key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <p className="flex-grow text-lg">{item.text}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
