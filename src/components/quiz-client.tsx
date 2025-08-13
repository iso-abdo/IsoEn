'use client';

import type { McqQuestion, TrueFalseQuestion } from '@/types';
import { useState, useMemo } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, RefreshCw, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useGamification } from '@/hooks/use-gamification';

type CombinedQuestion = (McqQuestion & { type: 'mcq' }) | (TrueFalseQuestion & { type: 'tf' });

interface QuizClientProps {
  quiz: {
    id: string;
    title: string;
    questions: CombinedQuestion[];
  };
}

export default function QuizClient({ quiz }: QuizClientProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string | boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { completeQuiz } = useGamification();

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = () => {
    const correctAnswersCount = calculateCorrectAnswers();
    completeQuiz(quiz.id, correctAnswersCount);
    setIsSubmitted(true);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const calculateCorrectAnswers = () => {
    let correctCount = 0;
    quiz.questions.forEach((q, index) => {
      const userAnswer = selectedAnswers[index];
      if (q.type === 'mcq' && userAnswer === q.answer) {
        correctCount++;
      } else if (q.type === 'tf' && userAnswer === q.answer) {
        correctCount++;
      }
    });
    return correctCount;
  };
  
  const score = useMemo(() => {
    if (!isSubmitted) return 0;
    const correctAnswers = calculateCorrectAnswers();
    return (correctAnswers / quiz.questions.length) * 100;
  }, [isSubmitted, selectedAnswers, quiz.questions]);


  if (isSubmitted) {
    return (
      <Card>
        <CardHeader className="items-center">
          <CardTitle className="text-2xl font-headline">Quiz Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-lg font-medium">Your Score</p>
            <p className="text-5xl font-bold text-primary">{Math.round(score)}%</p>
            <Progress value={score} className="w-full mt-2" />
          </div>
          <div className="space-y-4">
            {quiz.questions.map((q, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = q.type === 'mcq' ? userAnswer === q.answer : userAnswer === q.answer;
              const correctAnswer = q.type === 'mcq' ? q.answer : q.answer.toString();

              return (
                <div key={index} className="border p-4 rounded-md space-y-2">
                  <p className="font-medium">{index + 1}. {q.question}</p>
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <p className={cn(isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400')}>
                      Your answer: {userAnswer?.toString() ?? 'Not answered'}
                    </p>
                  </div>
                  {!isCorrect && (
                    <p className="text-sm text-muted-foreground">
                      Correct answer: {correctAnswer}
                    </p>
                  )}
                  <Alert>
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Explanation</AlertTitle>
                    <AlertDescription>
                      {q.explanation}
                    </AlertDescription>
                  </Alert>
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
        {currentQuestion.type === 'mcq' ? (
            <RadioGroup
                value={selectedAnswers[currentQuestionIndex] as string}
                onValueChange={(value) =>
                setSelectedAnswers({
                    ...selectedAnswers,
                    [currentQuestionIndex]: value,
                })
                }
            >
                {(currentQuestion as McqQuestion).options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        <span className="block">{option}</span>
                    </Label>
                    </div>
                ))}
            </RadioGroup>
        ) : (
            <RadioGroup
                value={(selectedAnswers[currentQuestionIndex] as boolean)?.toString()}
                onValueChange={(value) =>
                setSelectedAnswers({
                    ...selectedAnswers,
                    [currentQuestionIndex]: value === 'true',
                })
                }
            >
                <div className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
                    <RadioGroupItem value="true" id="option-true" />
                    <Label htmlFor="option-true" className="flex-1 cursor-pointer">True</Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-accent">
                    <RadioGroupItem value="false" id="option-false" />
                    <Label htmlFor="option-false" className="flex-1 cursor-pointer">False</Label>
                </div>
            </RadioGroup>
        )}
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