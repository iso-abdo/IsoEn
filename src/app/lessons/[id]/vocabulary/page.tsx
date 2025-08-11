'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import BackButton from '@/components/back-button';

export default function LessonVocabularyPage() {
  const params = useParams();
  const lessonId = params.id as string;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="relative text-center mb-12">
            <div className="absolute top-1/2 -translate-y-1/2 left-0">
                <BackButton />
            </div>
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
                    {lesson.title}: Vocabulary
                </h1>
                <p className="mt-2 text-2xl text-muted-foreground">Unit {lesson.unit}</p>
            </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vocabulary</CardTitle>
            <CardDescription>New words and phrases.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>English</TableHead>
                  <TableHead className="text-right font-arabic" lang="ar" dir="rtl">
                    العربية
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lesson.vocabulary.map((vocab, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{vocab.english}</TableCell>
                    <TableCell className="text-right font-arabic" lang="ar" dir="rtl">
                      {vocab.arabic}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </div>
  );
}
