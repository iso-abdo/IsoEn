import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function LessonGrammarPage({ params }: { params: { id: string } }) {
  const lesson = mockLessons.find((l) => l.id === params.id);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          {lesson.title}: Grammar
        </h1>
        <p className="mt-2 text-2xl text-muted-foreground">{lesson.unit}</p>
      </div>

      <div className="space-y-8">
        {lesson.grammar.map((rule, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="text-2xl font-headline">{rule.rule}</CardTitle>
              <CardDescription className="font-arabic text-xl">{rule.rule_ar}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">Explanation</h3>
                <p className="text-muted-foreground">{rule.explanation_en}</p>
                <p className="font-arabic text-muted-foreground mt-1" dir="rtl">{rule.explanation_ar}</p>
              </div>

              <Separator />

              <div>
                <h3 className="font-bold text-lg mb-2">Structure</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold">English</h4>
                    <p><Badge variant="secondary">Affirmative:</Badge> {rule.structure_en.affirmative}</p>
                    <p><Badge variant="secondary">Negative:</Badge> {rule.structure_en.negative}</p>
                    <p><Badge variant="secondary">Question:</Badge> {rule.structure_en.question}</p>
                  </div>
                  <div className="space-y-2 font-arabic" dir="rtl">
                    <h4 className="font-semibold">العربية</h4>
                    <p><Badge variant="secondary">الإثبات:</Badge> {rule.structure_ar.affirmative}</p>
                    <p><Badge variant="secondary">النفي:</Badge> {rule.structure_ar.negative}</p>
                    <p><Badge variant="secondary">السؤال:</Badge> {rule.structure_ar.question}</p>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="font-bold text-lg mb-2">Signal Words</h3>
                 <div className="flex flex-wrap gap-2">
                    {rule.signal_words_en.map((word, i) => (
                        <Badge key={i}>{word}</Badge>
                    ))}
                 </div>
                 <div className="flex flex-wrap gap-2 mt-2 font-arabic" dir="rtl">
                    {rule.signal_words_ar.map((word, i) => (
                        <Badge key={i}>{word}</Badge>
                    ))}
                 </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-bold text-lg mb-2">Examples</h3>
                <ul className="space-y-2">
                  {rule.examples.map((example, exIndex) => (
                    <li key={exIndex} className="p-3 bg-muted/50 rounded-md">
                      <p>{example.en}</p>
                      <p className="font-arabic text-muted-foreground" dir="rtl">{example.ar}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
