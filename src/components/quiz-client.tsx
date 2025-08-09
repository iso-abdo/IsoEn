'use client';

import type { Question } from '@/types';
import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizClientProps {
  quiz: {
    id: string;
    title: string;
    questions: Question[];
  };
}

export default function QuizClient({ quiz }: QuizClientProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const score =
    Object.values(selectedAnswers).reduce((correct, answer, index) => {
      if (answer === quiz.questions[index].answer) {
        return correct + 1;
      }
      return correct;
    }, 0) / quiz.questions.length;

  if (isSubmitted) {
    return (
      <Card>
        <CardHeader className="items-center">
          <CardTitle className="text-2xl font-headline">Quiz Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-lg font-medium">Your Score</p>
            <p className="text-5xl font-bold text-primary">{Math.round(score * 100)}%</p>
            <Progress value={score * 100} className="w-full mt-2" />
          </div>
          <div className="space-y-4">
            {quiz.questions.map((q, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === q.answer;
              return (
                <div key={index} className="border p-4 rounded-md">
                  <p className="font-medium">{q.question}</p>
                  <div className="mt-2 flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <p className={cn(isCorrect ? 'text-green-500' : 'text-red-500')}>
                      Your answer: {userAnswer ?? 'Not answered'}
                    </p>
                  </div>
                  {!isCorrect && (
                    <p className="text-sm text-green-600">
                      Correct answer: {q.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleRestart} className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            Restart Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          Question {currentQuestionIndex + 1} of {quiz.questions.length}
        </CardTitle>
        <p className="font-medium text-xl">{currentQuestion.question}</p>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedAnswers[currentQuestionIndex]}
          onValueChange={(value) =>
            setSelectedAnswers({
              ...selectedAnswers,
              [currentQuestionIndex]: value,
            })
          }
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
              <RadioGroupItem value={option} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                <span className="block">{option}</span>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        {isLastQuestion ? (
          <Button onClick={handleSubmit} disabled={selectedAnswers[currentQuestionIndex] === undefined} className="w-full">
            Submit
          </Button>
        ) : (
          <Button onClick={handleNext} disabled={selectedAnswers[currentQuestionIndex] === undefined} className="w-full">
            Next Question
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
