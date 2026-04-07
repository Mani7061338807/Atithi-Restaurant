'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '@/data/menu';
import { useCartStore } from '@/store/useCartStore';
import toast from 'react-hot-toast';

interface FoodCardProps {
  item: MenuItem;
}

const FoodCard = ({ item }: FoodCardProps) => {
  const { addToCart, items, increaseQuantity, decreaseQuantity } = useCartStore();
  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(`${item.name} added to cart`, {
      style: {
        background: '#1A1A1A',
        color: '#D4AF37',
        border: '1px solid rgba(212, 175, 55, 0.2)',
      },
      iconTheme: {
        primary: '#D4AF37',
        secondary: '#1A1A1A',
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group glass rounded-2xl overflow-hidden hover:border-gold/40 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 glass px-2.5 py-1 rounded-full text-xs font-bold text-gold border border-gold/20">
          ₹{item.price}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-playfair font-bold text-white group-hover:text-gold transition-colors">
            {item.name}
          </h3>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${item.category === 'Veg' ? 'border-green-500/30 text-green-500' : 'border-red-500/30 text-red-500'}`}>
            {item.category}
          </span>
        </div>
        <p className="text-sm text-foreground/60 line-clamp-2 mb-6 flex-grow">
          {item.description}
        </p>

        <div className="mt-auto pt-4 border-t border-gold/5 flex items-center justify-between">
          {quantity > 0 ? (
            <div className="flex items-center gap-4 bg-background-dark/50 p-1 rounded-lg border border-gold/10">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="p-1 hover:text-gold transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>
              <span className="font-bold text-gold w-4 text-center">{quantity}</span>
              <button
                onClick={() => increaseQuantity(item.id)}
                className="p-1 hover:text-gold transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 bg-transparent border border-gold/30 hover:bg-gold hover:text-background-dark font-semibold py-2 rounded-xl transition-all duration-300"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
