import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function LessonDetailPage({ params }: { params: { id: string } }) {
  const lesson = mockLessons.find((l) => l.id === params.id);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          {lesson.title_en}
        </h1>
        <p className="mt-2 font-arabic text-2xl text-muted-foreground">{lesson.title_ar}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lesson Content</CardTitle>
          <CardDescription>Read the content in both English and Arabic.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg">
          <div className="prose dark:prose-invert max-w-none">
            <h3 className="font-headline">English</h3>
            <p>{lesson.content_en}</p>
          </div>
          <div className="prose dark:prose-invert max-w-none font-arabic" lang="ar" dir="rtl">
            <h3 className="font-headline">العربية</h3>
            <p>{lesson.content_ar}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Examples</CardTitle>
          <CardDescription>Review these examples to reinforce your understanding.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>English</TableHead>
                <TableHead className="text-right font-arabic" lang="ar" dir="rtl">العربية</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lesson.examples.map((example, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{example.en}</TableCell>
                  <TableCell className="text-right font-arabic" lang="ar" dir="rtl">{example.ar}</TableCell>
                  <TableCell>
                    <Badge variant={example.type === 'word' ? 'secondary' : 'outline'}>
                      {example.type}
                    </Badge>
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
