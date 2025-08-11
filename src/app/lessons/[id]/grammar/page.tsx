'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import BackButton from '@/components/back-button';


export default function LessonGrammarPage({ params }: { params: { id: string } }) {
  const lessonId = params.id;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson) {
    notFound();
  }

  // A helper function to check if a structure object is valid and not empty
  const isStructureValid = (structure: any) => {
    return (
      structure &&
      (structure.affirmative || structure.negative || structure.question || structure.time || structure.place)
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
       <div className="relative mb-12 text-center">
        <div className="absolute top-1/2 -translate-y-1/2 left-0">
            <BackButton />
        </div>
        <div>
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
            {lesson.title}: Grammar
            </h1>
            <p className="mt-2 text-2xl text-muted-foreground">{lesson.unit}</p>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4">
        {lesson.grammar.map((rule, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-b-0">
             <Card>
              <AccordionTrigger className="p-6 text-left">
                  <div className="flex-1">
                    <h2 className="text-2xl font-headline">{rule.rule}</h2>
                    <p className="font-arabic text-xl text-muted-foreground">{rule.rule_ar}</p>
                  </div>
              </AccordionTrigger>
              <AccordionContent>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2">Explanation</h3>
                    <div className="text-muted-foreground">{rule.explanation_en}</div>
                    <div className="font-arabic text-muted-foreground mt-1" dir="rtl">{rule.explanation_ar}</div>
                  </div>

                  {isStructureValid(rule.structure_en) && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Structure</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <h4 className="font-semibold">English</h4>
                            {rule.structure_en.affirmative && <div><Badge variant="secondary">Affirmative:</Badge> {rule.structure_en.affirmative}</div>}
                            {rule.structure_en.negative && <div><Badge variant="secondary">Negative:</Badge> {rule.structure_en.negative}</div>}
                            {rule.structure_en.question && <div><Badge variant="secondary">Question:</Badge> {rule.structure_en.question}</div>}
                            {rule.structure_en.time && <div><Badge variant="secondary">Time:</Badge> {rule.structure_en.time}</div>}
                            {rule.structure_en.place && <div><Badge variant="secondary">Place:</Badge> {rule.structure_en.place}</div>}
                          </div>
                          <div className="space-y-2 font-arabic" dir="rtl">
                            <h4 className="font-semibold">العربية</h4>
                            {rule.structure_ar.affirmative && <div><Badge variant="secondary">الإثبات:</Badge> {rule.structure_ar.affirmative}</div>}
                            {rule.structure_ar.negative && <div><Badge variant="secondary">النفي:</Badge> {rule.structure_ar.negative}</div>}
                            {rule.structure_ar.question && <div><Badge variant="secondary">السؤال:</Badge> {rule.structure_ar.question}</div>}
                             {rule.structure_ar.time && <div><Badge variant="secondary">الوقت:</Badge> {rule.structure_ar.time}</div>}
                            {rule.structure_ar.place && <div><Badge variant="secondary">المكان:</Badge> {rule.structure_ar.place}</div>}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {rule.signal_words_en && rule.signal_words_en.length > 0 && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Signal Words</h3>
                        <div className="flex flex-wrap gap-2">
                            {rule.signal_words_en.map((word, i) => (
                                <Badge key={i}>{word}</Badge>
                            ))}
                        </div>
                        {rule.signal_words_ar && rule.signal_words_ar.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2 font-arabic" dir="rtl">
                              {rule.signal_words_ar.map((word, i) => (
                                  <Badge key={i}>{word}</Badge>
                              ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {rule.examples && rule.examples.length > 0 && (
                    <>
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
                    </>
                  )}
                </CardContent>
              </AccordionContent>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
