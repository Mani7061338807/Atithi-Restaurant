'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem as CartItemType, useCartStore } from '@/store/useCartStore';

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCartStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="glass p-5 md:p-6 rounded-3xl flex flex-col md:flex-row gap-6 items-center group hover:border-gold/30 transition-all duration-300"
    >
      <div className="relative w-full md:w-32 aspect-square rounded-2xl overflow-hidden shrink-0 border border-gold/10">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="flex-grow flex flex-col gap-2 w-full">
        <div className="flex justify-between items-start">
          <h3 className="text-xl md:text-2xl font-playfair font-bold text-white leading-none group-hover:text-gold transition-colors">{item.name}</h3>
          <span className="text-xl font-bold gold-text-gradient font-inter">₹{item.price * item.quantity}</span>
        </div>
        <p className="text-sm text-foreground/40 mb-4 line-clamp-1">{item.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-6 bg-background-dark/50 p-2 rounded-2xl border border-gold/10">
            <button
              onClick={() => decreaseQuantity(item.id)}
              className="p-1 px-2 hover:text-gold transition-colors text-foreground/60"
            >
              <Minus size={18} />
            </button>
            <span className="font-black text-gold text-xl w-6 text-center tabular-nums">{item.quantity}</span>
            <button
              onClick={() => increaseQuantity(item.id)}
              className="p-1 px-2 hover:text-gold transition-colors text-foreground/60"
            >
              <Plus size={18} />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="flex items-center gap-2 text-red-500/60 hover:text-red-500 text-xs uppercase tracking-widest font-black transition-colors"
          >
            <Trash2 size={16} />
            <span className="mt-0.5">Remove</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
