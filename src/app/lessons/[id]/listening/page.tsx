'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import BackButton from '@/components/back-button';

// This is a client component because we will add audio playback functionality
// For now, we are just displaying the text and a button.
// 'use client'; 

export default function LessonListeningPage({ params }: { params: { id: string } }) {
  const lessonId = params.id;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson || !lesson.listening) {
    notFound();
  }

  const handlePlayAudio = (audioFile: string) => {
    console.log(`Playing audio: ${audioFile}`);
    // In a real app, you would use a library like Howler.js or the native Audio API
    // const audio = new Audio(`/sounds/${audioFile}`);
    // audio.play();
    alert(`(Placeholder) Playing audio: ${audioFile}`);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="relative mb-12 text-center">
         <div className="absolute top-1/2 -translate-y-1/2 left-0">
            <BackButton />
        </div>
        <div>
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
            {lesson.title}: Listening
            </h1>
            <p className="mt-2 text-2xl text-muted-foreground">{lesson.unit}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listening Practice</CardTitle>
          <CardDescription>Listen to the sentences and practice your comprehension.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {lesson.listening.map((item, index) => (
              <li key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <p className="flex-grow">{item.text}</p>
                <Button variant="outline" size="icon" onClick={() => handlePlayAudio(item.audio)}>
                  <Volume2 className="h-5 w-5" />
                  <span className="sr-only">Play Audio</span>
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
