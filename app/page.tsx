import { Suspense } from 'react';
import Link from 'next/link';
import PromptGenerator from '@/components/PromptGenerator';

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Creative Prompt Generator
          </h1>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Generate a focused creative brief to kick off your next practice session.
          </p>
          <Link href="/saved" className="text-sm text-zinc-600 underline dark:text-zinc-400">
            View saved prompts
          </Link>
        </div>
        <Suspense fallback={null}>
          <PromptGenerator />
        </Suspense>
      </main>
    </div>
  );
}
