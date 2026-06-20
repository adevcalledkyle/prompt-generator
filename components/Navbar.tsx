import Link from 'next/link';

const NAV_LINKS = [
  { href: '/saved', label: 'Saved' },
  { href: '/history', label: 'History' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 h-16 border-b border-zinc-200/50 bg-zinc-50/70 backdrop-blur-md dark:border-zinc-800/50 dark:bg-black/70">
      <div className="mx-auto flex h-full max-w-3xl items-center justify-between px-6">
        <Link href="/" className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Catalyst
        </Link>
        {/* mix-blend-difference keeps these legible over any content scrolling beneath the blurred bar */}
        <nav className="mix-blend-difference flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
