// components/Header.tsx
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-black/80 backdrop-blur-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
        <Link href="/" className="text-xl md:text-2xl font-bold">StoryBit</Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/browse" className="hover:underline">Browse</Link>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="px-3 py-1 border rounded">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black/90 px-4 py-3">
          <Link href="/" className="block py-2">Home</Link>
          <Link href="/browse" className="block py-2">Browse</Link>
        </div>
      )}
    </header>
  );
}
