import type { Metadata } from 'next';
import Link from 'next/link';
import HistoryList from '@/components/HistoryList';

export const metadata: Metadata = {
  title: 'Prompt History',
};

export default function HistoryPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">History</h1>
          <Link href="/" className="text-sm text-zinc-600 underline dark:text-zinc-400">
            Back to generator
          </Link>
        </div>
        <HistoryList />
      </main>
    </div>
  );
}
