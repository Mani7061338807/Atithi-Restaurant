'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FoodCard from '@/components/FoodCard';
import { menuItems } from '@/data/menu';

import CategoryTabs from '@/components/CategoryTabs';

const categories = ['All', 'Veg', 'Non-Veg', 'Starters', 'Desserts', 'Drinks'] as const;

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-background-dark">
      <Navbar />

      {/* Header Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[150px] -z-10 rounded-full" />
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors mb-8 group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-xs uppercase tracking-widest leading-none mt-0.5 italic">Back to Home</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-widest uppercase text-xs block px-4 py-1.5 glass w-fit rounded-full border border-gold/10">The Fine Menu</span>
              <h1 className="text-5xl md:text-7xl font-playfair font-black text-white leading-tight">Authentic <br /><span className="gold-text-gradient">Culinary Flavors.</span></h1>
            </div>
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 group-focus-within:text-gold transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search flavors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 glass border border-gold/10 rounded-2xl focus:outline-none focus:border-gold/40 text-foreground transition-all duration-300 placeholder:text-foreground/30 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-gold transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Categories Tab */}
          <CategoryTabs 
            categories={categories} 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 min-h-[400px]">
             <AnimatePresence mode="popLayout">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                    <FoodCard key={item.id} item={item} />
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="col-span-full flex flex-col items-center justify-center py-20 text-center space-y-6"
                  >
                     <div className="bg-surface p-8 rounded-full border border-gold/10 text-gold/20">
                        <Filter size={80} strokeWidth={1} />
                     </div>
                     <h3 className="text-2xl font-playfair font-bold text-white">No flavors found matching your search.</h3>
                     <p className="text-foreground/40 max-w-sm mx-auto">Try adjusting your filters or search keywords to find what you&apos;re looking for.</p>
                     <button
                        onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                        className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-background-dark font-bold rounded-xl transition-all"
                     >
                        Clear All Filters
                     </button>
                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Floating Cart (Only shown if items exist and on mobile) */}
      <Footer />
    </main>
  );
}
