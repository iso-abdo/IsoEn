import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Grammar Rules</CardTitle>
              <CardDescription>Key grammar points for this unit.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {lesson.grammar.map((rule, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>
                      <div className="text-left">
                        <p className="font-medium">{rule.rule}</p>
                        <p className="font-arabic text-muted-foreground">{rule.rule_ar}</p>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 pl-4">
                        {rule.examples.map((example, exIndex) => (
                          <li key={exIndex} className="text-sm">
                            <p>{example.en}</p>
                            <p className="font-arabic text-muted-foreground">{example.ar}</p>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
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
                    <TableCell className="font-medium">{vocab.en}</TableCell>
                    <TableCell className="text-right font-arabic" lang="ar" dir="rtl">
                      {vocab.ar}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
