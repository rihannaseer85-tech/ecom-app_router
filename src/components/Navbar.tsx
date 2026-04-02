'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import Link from 'next/link';

export default function Navbar() {
  const { count, toggleCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#F5F0E8]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display text-2xl font-light tracking-[0.2em] text-charcoal hover:text-rust transition-colors">
            LUMIÈRE
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['New Arrivals', 'Women', 'Accessories', 'Sale'].map(link => (
              <Link
                key={link}
                href="/"
                className="text-sm tracking-widest uppercase font-light text-charcoal/70 hover:text-charcoal transition-colors"
              >
                {link}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:text-rust transition-colors" aria-label="Search">
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={toggleCart}
              className="relative p-2 hover:text-rust transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-rust text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {count}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2 hover:text-rust transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#F5F0E8] border-t border-sand px-6 py-4 flex flex-col gap-4">
            {['New Arrivals', 'Women', 'Accessories', 'Sale'].map(link => (
              <Link
                key={link}
                href="/"
                className="text-sm tracking-widest uppercase font-light text-charcoal/70"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
