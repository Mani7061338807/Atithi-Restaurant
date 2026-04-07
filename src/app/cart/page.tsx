'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/useCartStore';

import CartItem from '@/components/CartItem';
import OrderSummary from '@/components/OrderSummary';

export default function CartPage() {
  const { items, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background-dark">
        <Navbar />
        <section className="pt-48 pb-32">
          <div className="container mx-auto px-4 md:px-6 text-center space-y-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center justify-center w-32 h-32 bg-surface rounded-full border border-gold/10 text-gold mb-8"
            >
              <ShoppingBag size={64} strokeWidth={1} />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-playfair font-black text-white">Your Cart is <span className="gold-text-gradient">Empty.</span></h1>
            <p className="text-foreground/40 max-w-sm mx-auto text-lg leading-relaxed">
              Looks like you haven&apos;t added any scrumptious flavors to your culinary journey yet.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-3 px-12 py-4 bg-gold text-background-dark font-black rounded-2xl hover:scale-105 active:scale-95 transition-all text-lg shadow-2xl"
            >
              Discover the Menu
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background-dark">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-end mb-16 border-b border-gold/5 pb-8">
             <div className="space-y-4">
               <Link href="/menu" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors group mb-4">
                 <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                 <span className="font-bold text-xs uppercase tracking-widest leading-none mt-0.5 italic">Continue Shopping</span>
               </Link>
               <h1 className="text-4xl md:text-6xl font-playfair font-black text-white leading-tight">Your <span className="gold-text-gradient italic">Culinary Selection.</span></h1>
             </div>
             <p className="text-foreground/40 font-bold uppercase tracking-widest text-xs italic">
                {items.reduce((acc, item) => acc + item.quantity, 0)} Items in list
             </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </div>

            {/* Summary Panel */}
            <div className="lg:col-span-4">
              <OrderSummary totalPrice={totalPrice} showCheckoutButton={true} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
