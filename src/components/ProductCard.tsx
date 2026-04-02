'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/lib/products';
import { useCart } from '@/lib/CartContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const [wished, setWished] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="product-card group animate-fade-up"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-sand/20 aspect-[3/4]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="product-image object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] tracking-widest uppercase px-2.5 py-1 font-medium ${
            product.badge === 'Sale' ? 'bg-rust text-white' :
            product.badge === 'New' ? 'bg-charcoal text-cream' :
            'bg-sage text-white'
          }`}>
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setWished(!wished)}
          className="absolute top-3 right-3 w-8 h-8 bg-cream/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-cream"
          aria-label="Add to wishlist"
        >
          <Heart
            size={14}
            strokeWidth={1.5}
            className={wished ? 'fill-rust stroke-rust' : 'text-charcoal'}
          />
        </button>

        {/* Quick add */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <button
            onClick={handleAdd}
            className={`w-full py-3 text-xs tracking-widest uppercase font-medium transition-colors duration-200 ${
              added
                ? 'bg-sage text-white'
                : 'bg-charcoal text-cream hover:bg-rust'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <ShoppingBag size={12} />
              {added ? 'Added!' : 'Quick Add'}
            </span>
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="pt-3 pb-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] tracking-widest uppercase text-charcoal/40 mb-0.5">{product.category}</p>
            <h3 className="font-display text-lg font-light leading-tight">{product.name}</h3>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-display text-lg">${product.price}</p>
            {product.originalPrice && (
              <p className="text-xs text-charcoal/40 line-through">${product.originalPrice}</p>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < Math.floor(product.rating) ? 'fill-rust stroke-rust' : 'stroke-charcoal/20 fill-none'}
              />
            ))}
          </div>
          <span className="text-[10px] text-charcoal/40">({product.reviews})</span>
        </div>

        {/* Color swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1.5 mt-2">
            {product.colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-4 h-4 rounded-full border transition-all ${
                  selectedColor === color ? 'border-charcoal scale-110' : 'border-transparent hover:border-charcoal/30'
                }`}
                style={{ backgroundColor: color }}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
