'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Home, UtensilsCrossed } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SuccessPage() {
  const [orderNumber] = useState(() => {
    const randomNum = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    return `ATH-${randomNum}`;
  });

  return (
    <main className="min-h-screen bg-background-dark">
      <Navbar />

      <section className="pt-48 pb-32">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-12">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="inline-flex items-center justify-center p-8 bg-gold rounded-full border border-gold/40 text-background-dark shadow-2xl relative"
          >
            <CheckCircle2 size={80} strokeWidth={1.5} className="drop-shadow-2xl" />
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute -top-4 -right-4 w-12 h-12 glass rounded-full flex items-center justify-center border-gold text-gold"
            >
                <UtensilsCrossed size={20} />
            </motion.div>
          </motion.div>

          <div className="space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gold font-black tracking-[0.2em] uppercase text-xs glass px-6 py-2 rounded-full border border-gold/20"
            >
              Culinary Journey Confirmed
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-playfair font-black text-white leading-tight">
                Order <span className="gold-text-gradient italic">Confirmed!</span>
            </h1>
            <p className="text-foreground/60 max-w-lg mx-auto text-lg leading-relaxed font-medium italic">
                Thank you for choosing Atithi Family Restaurant. Your culinary masterpieces are being prepared with passion and will reach you shortly.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass max-w-sm mx-auto p-8 rounded-[32px] border-gold/10 shadow-2xl flex flex-col items-center gap-4 hover:border-gold/30 transition-all duration-500"
          >
             <span className="text-[10px] uppercase font-black tracking-widest text-foreground/40 italic">Order Identification</span>
             <p className="text-3xl font-black gold-text-gradient font-inter tracking-tighter shadow-gold drop-shadow-lg">{orderNumber}</p>
             <div className="h-[1px] w-full bg-gold/5 my-4" />
             <p className="text-xs text-foreground/40 font-bold uppercase tracking-widest italic flex items-center gap-2">
                Estimated Delivery: <span className="text-gold font-black">35-45 Mins</span>
             </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-12 py-4 bg-background-dark border border-gold/30 text-gold font-black rounded-2xl hover:bg-gold/5 active:scale-95 transition-all text-lg shadow-2xl group"
            >
              <Home size={20} className="group-hover:-translate-y-1 transition-transform" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-3 px-12 py-4 bg-gold text-background-dark font-black rounded-2xl hover:scale-105 active:scale-95 transition-all text-lg shadow-2xl group"
            >
              <span>Order More</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
