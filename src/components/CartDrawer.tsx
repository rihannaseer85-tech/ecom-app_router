'use client';

import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import Image from 'next/image';

export default function CartDrawer() {
  const { state, closeCart, removeItem, updateQty, total } = useCart();

  return (
    <>
      {/* Overlay */}
      {state.isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-50 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#F5F0E8] z-50 flex flex-col shadow-2xl transition-transform duration-400 ease-in-out ${
        state.isOpen ? 'translate-x-0' : 'translate-x-full'
      }`} style={{ transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}>
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-sand">
          <div>
            <h2 className="font-display text-2xl font-light tracking-wide">Your Bag</h2>
            <p className="text-xs text-charcoal/50 tracking-wider uppercase mt-0.5">
              {state.items.length} {state.items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button onClick={closeCart} className="p-2 hover:text-rust transition-colors">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <ShoppingBag size={40} strokeWidth={1} className="text-charcoal/20 mb-4" />
              <p className="font-display text-xl font-light text-charcoal/40">Your bag is empty</p>
              <p className="text-xs text-charcoal/30 mt-2 tracking-wide">Add pieces you love</p>
              <button
                onClick={closeCart}
                className="mt-6 text-xs tracking-widest uppercase border border-charcoal px-6 py-3 hover:bg-charcoal hover:text-cream transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            state.items.map(item => (
              <div key={item.id} className="flex gap-4 pb-5 border-b border-sand/60 last:border-0">
                <div className="relative w-20 h-24 overflow-hidden bg-sand/20 flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display text-base font-light leading-tight">{item.name}</h3>
                      <p className="text-xs text-charcoal/50 tracking-wider uppercase mt-0.5">{item.category}</p>
                      {item.selectedColor && (
                        <div
                          className="w-3 h-3 rounded-full mt-1.5 border border-sand"
                          style={{ backgroundColor: item.selectedColor }}
                        />
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-charcoal/30 hover:text-rust transition-colors ml-2 flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-sand">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-sand/40 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-7 h-7 flex items-center justify-center text-xs font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-sand/40 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-display text-base">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-sand px-6 py-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs tracking-widest uppercase text-charcoal/60">Subtotal</span>
              <span className="font-display text-xl">${total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-charcoal/40 text-center tracking-wide">Shipping & taxes calculated at checkout</p>
            <button className="w-full bg-charcoal text-cream text-xs tracking-widest uppercase py-4 hover:bg-rust transition-colors duration-300 font-medium">
              Proceed to Checkout
            </button>
            <button
              onClick={closeCart}
              className="w-full border border-charcoal/20 text-charcoal/60 text-xs tracking-widest uppercase py-3 hover:border-charcoal hover:text-charcoal transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
