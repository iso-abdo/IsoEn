import Fancy3DButton from '@/components/fancy-3d-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, CheckCircle, BookMarked, HelpCircle, ClipboardCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">
          Welcome to IsoEn
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Your journey to mastering English starts here. Explore interactive lessons and test your knowledge with our quizzes.
        </p>
      </section>

      <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <BookOpen className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Interactive Lessons</CardTitle>
              <CardDescription>
                Learn new vocabulary and grammar with our detailed lessons.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Each lesson provides clear explanations in English and Arabic, along with practical examples to help you understand.
            </p>
            <Link href="/lessons">
              <Fancy3DButton variant="primary" size="md" icon={<ArrowRight />}>
                Browse Lessons
              </Fancy3DButton>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <CheckCircle className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Lesson Quizzes</CardTitle>
              <CardDescription>
                Challenge yourself with quizzes based on the lessons.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Reinforce your learning and track your progress by taking quizzes. Get immediate feedback on your answers.
            </p>
            <Link href="/quizzes">
                <Fancy3DButton variant='accent' size='md' icon={<ArrowRight/>}>
                    Take a Quiz
                </Fancy3DButton>
            </Link>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <BookMarked className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Dictionary</CardTitle>
              <CardDescription>
                Explore our categorized dictionary with examples.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Look up words, hear how they are pronounced, and see them in context.
            </p>
            <Link href="/dictionary">
                <Fancy3DButton variant='ghost' size='md' icon={<ArrowRight/>}>
                    Open Dictionary
                </Fancy3DButton>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <HelpCircle className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Question Bank</CardTitle>
              <CardDescription>
                Practice with a large set of various questions.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Test your overall knowledge with multiple choice, true/false, and fill-in-the-blank questions.
            </p>
             <Link href="/question-bank">
                <Fancy3DButton variant='primary' size='md' icon={<ArrowRight/>}>
                    Go to Question Bank
                </Fancy3DButton>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300 col-span-1 md:col-span-2 lg:col-span-3">
          <CardHeader className="flex flex-row items-center gap-4">
            <ClipboardCheck className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Final Exams</CardTitle>
              <CardDescription>
                Test your knowledge with comprehensive final exams.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Prepare for your finals with a series of exams covering all the material from the first term. Each exam contains 40 random questions.
            </p>
             <Link href="/final-exams">
                <Fancy3DButton variant='accent' size='md' icon={<ArrowRight/>}>
                    Go to Final Exams
                </Fancy3DButton>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
