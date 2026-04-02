import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-display text-3xl font-light tracking-[0.2em] mb-4">LUMIÈRE</h2>
            <p className="text-cream/40 text-xs leading-relaxed">
              Slow fashion for the considered wardrobe. Each piece crafted with intention.
            </p>
            <div className="flex gap-3 mt-6">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button key={i} className="w-8 h-8 border border-cream/20 flex items-center justify-center hover:border-cream/60 transition-colors">
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Shop', links: ['New Arrivals', 'Women', 'Accessories', 'Sale'] },
            { title: 'Company', links: ['About Us', 'Sustainability', 'Careers', 'Press'] },
            { title: 'Support', links: ['Shipping', 'Returns', 'Size Guide', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-cream/40 mb-5">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-cream/60 hover:text-cream transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-cream/30 tracking-wide">
            © 2025 LUMIÈRE. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <a key={l} href="#" className="text-xs text-cream/30 hover:text-cream/60 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
