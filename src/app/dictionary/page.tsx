import { dictionaryData } from '@/lib/dictionary-data';
import DictionaryClient from '@/components/dictionary-client';

export default function DictionaryPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
          Dictionary
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Search for words, listen to pronunciation, and save your favorites.
        </p>
      </div>
      <DictionaryClient categories={dictionaryData} />
    </div>
  );
}
