
'use client';
import { mockLessons } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import BackButton from '@/components/back-button';
import { Badge } from '@/components/ui/badge';


export default function LessonGrammarPage() {
  const params = useParams();
  const lessonId = params.id as string;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson) {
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
            {lesson.title}: Grammar
            </h1>
            <p className="mt-2 text-2xl text-muted-foreground">Unit {lesson.unit}</p>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4">
        {lesson.grammar.map((rule, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-b-0">
             <Card>
              <AccordionTrigger className="p-6 text-left">
                  <div className="flex-1">
                    <h2 className="text-2xl font-headline">{rule.rule}</h2>
                  </div>
              </AccordionTrigger>
              <AccordionContent>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2">Details</h3>
                    <div className="space-y-4">
                      {Object.entries(rule.details).map(([key, value]) => (
                        <div key={key} className="space-y-2">
                          <h4 className="font-semibold text-primary capitalize">{key.replace(/_/g, ' ')}</h4>
                          {typeof value === 'string' && <p className="ml-4">{value}</p>}
                          {Array.isArray(value) && (
                            <ul className="ml-4 space-y-1 list-disc list-inside">
                              {value.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                          )}
                          {typeof value === 'object' && !Array.isArray(value) && (
                             <div className="ml-4 space-y-2">
                               {Object.entries(value).map(([subKey, subValue]) => (
                                 <div key={subKey}>
                                   <span className="font-semibold">{subKey}:</span> {subValue as React.ReactNode}
                                 </div>
                               ))}
                             </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {rule.note && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Note</h3>
                        <p className="font-arabic text-muted-foreground" dir="rtl">{rule.note}</p>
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
