'use client';

import type { QBMCQQuestion, QBTrueFalseQuestion, QBFillBlankQuestion, QuestionBank } from '@/types';
import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGamification } from '@/hooks/use-gamification';

type Question = QBMCQQuestion | QBTrueFalseQuestion | QBFillBlankQuestion;

interface QuestionBankClientProps {
  questions: Question[];
  type: keyof QuestionBank;
}

export default function QuestionBankClient({ questions, type }: QuestionBankClientProps) {
  const [userAnswers, setUserAnswers] = useState<Record<number, string | boolean>>({});
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});
  const { addPointsForCorrectAnswer } = useGamification();

  const handleAnswerChange = (index: number, value: string | boolean) => {
    setUserAnswers(prev => ({ ...prev, [index]: value }));
  };

  const handleSubmit = (index: number, question: Question) => {
    setSubmitted(prev => ({ ...prev, [index]: true }));
    const userAnswer = userAnswers[index];
    const isCorrect = userAnswer?.toString().toLowerCase() === question.answer.toString().toLowerCase();

    if (isCorrect) {
      addPointsForCorrectAnswer(type, index);
    }
  };

  return (
    <div className="space-y-6">
      {questions.map((q, index) => {
        const isSubmitted = submitted[index];
        const userAnswer = userAnswers[index];
        const isCorrect = isSubmitted && userAnswer?.toString().toLowerCase() === q.answer.toString().toLowerCase();

        return (
          <Card key={index}>
            <CardContent className="pt-6">
              <p className="font-medium text-lg mb-4">{index + 1}. {q.question}</p>
              
              {type === 'mcq' && (
                <RadioGroup
                  value={userAnswer as string}
                  onValueChange={(value) => handleAnswerChange(index, value)}
                  disabled={isSubmitted}
                >
                  {(q as QBMCQQuestion).options.map((option, i) => (
                    <div key={i} className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
                      <RadioGroupItem value={option} id={`q${index}-option-${i}`} />
                      <Label htmlFor={`q${index}-option-${i}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {type === 'true_false' && (
                 <RadioGroup
                    value={(userAnswer as boolean)?.toString()}
                    onValueChange={(value) => handleAnswerChange(index, value === 'true')}
                    disabled={isSubmitted}
                  >
                    <div className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
                        <RadioGroupItem value="true" id={`q${index}-option-true`} />
                        <Label htmlFor={`q${index}-option-true`} className="flex-1 cursor-pointer">True</Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
                        <RadioGroupItem value="false" id={`q${index}-option-false`} />
                        <Label htmlFor={`q${index}-option-false`} className="flex-1 cursor-pointer">False</Label>
                    </div>
                </RadioGroup>
              )}

              {type === 'fill_blank' && (
                <Input
                  value={userAnswer as string || ''}
                  onChange={(e) => handleAnswerChange(index, e.target.value)}
                  disabled={isSubmitted}
                  placeholder="Your answer..."
                />
              )}

            </CardContent>
            <CardFooter className="flex-col items-stretch gap-4">
              {!isSubmitted ? (
                 <Button onClick={() => handleSubmit(index, q)} disabled={userAnswer === undefined || userAnswer === ''}>
                    Check Answer
                </Button>
              ) : (
                <div className={cn(
                  "flex items-center gap-2 p-3 rounded-md",
                  isCorrect ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"
                )}>
                    {isCorrect ? <CheckCircle className="h-5 w-5 text-green-600" /> : <XCircle className="h-5 w-5 text-red-600" />}
                    <div>
                        <p className={cn("font-semibold", isCorrect ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300')}>
                            {isCorrect ? 'Correct!' : 'Incorrect.'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            The correct answer is: <span className="font-bold">{q.answer.toString()}</span>
                        </p>
                    </div>
                </div>
              )}
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}