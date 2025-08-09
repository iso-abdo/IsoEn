import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, CheckCircle, BookMarked } from 'lucide-react';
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
            <Button asChild className="w-full md:w-auto">
              <Link href="/lessons">Browse Lessons</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center gap-4">
            <CheckCircle className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">Test Your Knowledge</CardTitle>
              <CardDescription>
                Challenge yourself with multiple-choice quizzes on various topics.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Reinforce your learning and track your progress by taking quizzes. Get immediate feedback on your answers.
            </p>
            <Button asChild className="w-full md:w-auto">
              <Link href="/quizzes">Take a Quiz</Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow duration-300 md:col-span-2 lg:col-span-1">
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
            <Button asChild className="w-full md:w-auto">
              <Link href="/dictionary">Open Dictionary</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
