import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=80"
          alt="Hero"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
        <div className="max-w-lg">
          <p className="text-cream/60 text-xs tracking-[0.4em] uppercase mb-4 animate-fade-up stagger-1">
            Spring / Summer 2025
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-light text-cream leading-[0.95] mb-6 animate-fade-up stagger-2">
            Wear What<br />
            <em>Matters</em>
          </h1>
          <p className="text-cream/70 text-sm leading-relaxed mb-8 max-w-xs animate-fade-up stagger-3">
            Slow fashion for the considered wardrobe. Each piece crafted to last a lifetime.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up stagger-4">
            <button className="bg-cream text-charcoal text-xs tracking-widest uppercase px-8 py-4 hover:bg-rust hover:text-white transition-colors duration-300 flex items-center gap-2 group">
              Shop Collection
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-cream/50 text-cream text-xs tracking-widest uppercase px-8 py-4 hover:border-cream hover:bg-cream/10 transition-colors duration-300">
              Our Story
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-cream/30 animate-pulse" />
        <span className="text-cream/40 text-[10px] tracking-[0.3em] uppercase rotate-90 mt-2">Scroll</span>
      </div>
    </section>
  );
}
