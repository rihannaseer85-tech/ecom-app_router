'use client';

import { useState } from 'react';
import { products, categories } from '@/lib/products';
import ProductCard from './ProductCard';
import { SlidersHorizontal, Grid2x2, LayoutGrid } from 'lucide-react';

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [twoCol, setTwoCol] = useState(false);

  const filtered = products.filter(p =>
    activeCategory === 'All' || p.category === activeCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        {/* Category filters */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] tracking-widest uppercase px-4 py-2 whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-charcoal text-cream'
                  : 'text-charcoal/60 hover:text-charcoal border border-transparent hover:border-charcoal/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal size={14} className="text-charcoal/40" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-[11px] tracking-widest uppercase bg-transparent border-none outline-none text-charcoal/60 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rated</option>
            </select>
          </div>
          <div className="flex gap-1 border-l border-sand pl-3">
            <button
              onClick={() => setTwoCol(false)}
              className={`p-1 transition-colors ${!twoCol ? 'text-charcoal' : 'text-charcoal/30'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setTwoCol(true)}
              className={`p-1 transition-colors ${twoCol ? 'text-charcoal' : 'text-charcoal/30'}`}
            >
              <Grid2x2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-charcoal/40 tracking-widest uppercase mb-6">
        {sorted.length} {sorted.length === 1 ? 'Piece' : 'Pieces'}
      </p>

      {/* Grid */}
      <div className={`grid gap-x-5 gap-y-10 ${
        twoCol
          ? 'grid-cols-2'
          : 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      }`}>
        {sorted.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
