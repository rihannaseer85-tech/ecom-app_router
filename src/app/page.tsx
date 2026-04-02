import AnnouncementBar from '@/components/AnnouncementBar';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Hero />

      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-2">
        <div className="flex items-end justify-between border-b border-sand pb-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-charcoal/40 mb-2">Curated Selection</p>
            <h2 className="font-display text-4xl md:text-5xl font-light">The Collection</h2>
          </div>
          <p className="text-sm text-charcoal/50 max-w-xs text-right hidden md:block leading-relaxed">
            Thoughtfully designed pieces for the modern wardrobe
          </p>
        </div>
      </div>

      <ProductGrid />

      {/* Feature band */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-charcoal text-cream px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-cream/40 mb-3">Our Promise</p>
            <h3 className="font-display text-3xl font-light">Quality Over Quantity</h3>
          </div>
          <div className="grid grid-cols-3 gap-10 text-center">
            {[
              { label: 'Ethically Made', detail: 'Fair wages, safe conditions' },
              { label: 'Natural Fabrics', detail: 'Organic & sustainable' },
              { label: 'Zero Waste', detail: 'Minimal packaging' },
            ].map(item => (
              <div key={item.label}>
                <p className="font-display text-lg font-light">{item.label}</p>
                <p className="text-xs text-cream/40 mt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
