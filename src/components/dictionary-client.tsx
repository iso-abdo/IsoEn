'use client';

import { useState } from 'react';
import type { DictionaryCategory, DictionaryEntry } from '@/types';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Volume2, Search } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface DictionaryClientProps {
  categories: DictionaryCategory[];
}

export default function DictionaryClient({ categories }: DictionaryClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState(categories[0]?.name || 'All');

  const handlePronounce = (text: string) => {
    // Placeholder for TTS functionality
    console.log(`Pronouncing: ${text}`);
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  const handleFavorite = (word: DictionaryEntry) => {
    // Placeholder for favorite functionality
    console.log(`Favorited: ${word.en}`);
    alert(`"${word.en}" added to favorites (console only).`);
  };

  const filteredWords = (words: DictionaryEntry[]) =>
    words.filter(
      (word) =>
        word.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.ar.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const allWords = categories.flatMap(category => category.words);
  const filteredAllWords = filteredWords(allWords);

  return (
    <div>
      <div className="mb-8 max-w-xl mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for a word..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 text-lg"
          />
        </div>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="All">All</TabsTrigger>
          {categories.map((category) => (
            <TabsTrigger key={category.name} value={category.name}>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>

        <ScrollArea className="h-[600px] mt-4">
            <TabsContent value="All">
                {filteredAllWords.map((word, index) => (
                    <WordCard key={index} word={word} onPronounce={handlePronounce} onFavorite={handleFavorite} />
                ))}
            </TabsContent>
            {categories.map((category) => (
            <TabsContent key={category.name} value={category.name}>
                {filteredWords(category.words).map((word, index) => (
                    <WordCard key={index} word={word} onPronounce={handlePronounce} onFavorite={handleFavorite} />
                ))}
            </TabsContent>
            ))}
        </ScrollArea>
      </Tabs>
    </div>
  );
}

interface WordCardProps {
    word: DictionaryEntry;
    onPronounce: (text: string) => void;
    onFavorite: (word: DictionaryEntry) => void;
}

function WordCard({ word, onPronounce, onFavorite }: WordCardProps) {
    return (
        <Card className="mb-4">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-2xl font-headline">{word.en}</CardTitle>
                        <p className="font-arabic text-xl text-muted-foreground" lang="ar" dir="rtl">{word.ar}</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={() => onPronounce(word.en)}>
                            <Volume2 className="h-5 w-5" />
                            <span className="sr-only">Pronounce</span>
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => onFavorite(word)}>
                            <Star className="h-5 w-5" />
                            <span className="sr-only">Favorite</span>
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-2 text-sm">
                    <div>
                        <p className="font-semibold">Example (EN):</p>
                        <p>{word.example_en}</p>
                    </div>
                    <div className="font-arabic" lang="ar" dir="rtl">
                        <p className="font-semibold">مثال (AR):</p>
                        <p>{word.example_ar}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
