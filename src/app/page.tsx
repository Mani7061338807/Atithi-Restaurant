'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight, Star, Clock, MapPin, Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FoodCard from '@/components/FoodCard';
import { menuItems } from '@/data/menu';

export default function Home() {
  const featuredDishes = menuItems.slice(0, 4);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/p/AF1QipNuzStPX9494rY37si23nOv3whEX0n8qgsN1Zw3=s773-k-no"
            alt="Hero background"
            fill
            className="object-cover opacity-30 scale-105 animate-pulse-slow"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center md:text-left grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-32 md:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-6 inline-block glass px-4 py-1.5 rounded-full"
            >
              Exquisite Dining Experience
            </motion.span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-black text-white mb-6 leading-tight">
              Delicious <br />
              Food for Every <br />
              <span className="gold-text-gradient">Occasion.</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-xl leading-relaxed font-light">
              Experience the authentic taste of India with a modern twist. Atithi Family Restaurant offers a premium dining journey that stays with you forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 items-center">
              <Link
                href="/menu"
                className="group relative px-8 py-4 bg-gold text-background-dark font-bold rounded-xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto"
              >
                <span>Order Now</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/menu"
                className="px-8 py-4 border border-gold/30 gold-text-gradient hover:border-gold/60 font-bold rounded-xl flex items-center gap-2 hover:bg-gold/5 active:scale-95 transition-all w-full sm:w-auto"
              >
                View Full Menu
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden md:block relative h-[500px] w-full"
          >
             <div className="absolute inset-0 bg-gold/20 blur-[120px] rounded-full" />
             {/* <Image
                src="https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=1200&q=80"
                alt="Signature Dish"
                fill
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
             /> */}
             <div className="absolute bottom-10 left-10 glass p-4 rounded-2xl flex items-center gap-4 border-gold/20 animate-bounce-slow">
                <div className="bg-gold p-2 rounded-full text-background-dark">
                    <Star size={20} fill="currentColor" />
                </div>
                <div>
                    <h5 className="font-bold text-white leading-none">Best Seller</h5>
                    <p className="text-xs text-foreground/60 mt-1">Chicken Biryani</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
           animate={{ y: [0, 10, 0] }}
           transition={{ duration: 2, repeat: Infinity }}
           className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-40"
        >
           <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-gold rounded-full" />
           </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-32 relative overflow-hidden bg-surface">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="aspect-[4/5] relative rounded-3xl overflow-hidden z-10 border border-gold/10 shadow-[0_40px_100px_-20px_rgba(212,175,55,0.15)] transition-transform duration-500 group-hover:-translate-y-2">
                <Image
                  src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepYf7HINl2xh3MHm8PSNGfSOLNrZGLi27NxWCcyKjghk7sR6-Thnj32XCyIeSVV0KzbXDJsHUpuR2Ef8qMKcbiJEF2LyMQjlBtuxxHBWUOGJcaMUESlP9ajDvOLE-HifmygeHkzuw=s901-k-no"
                  alt="Restaurant interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[10px] border-gold/5 rounded-full -z-0" />
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-gold/5 blur-[80px] rounded-full -z-0" />
              <div className="absolute -bottom-6 -left-6 glass p-8 rounded-3xl z-20 border border-gold/20 shadow-2xl max-w-xs">
                 <h4 className="text-4xl font-playfair font-black text-gold mb-1">15+</h4>
                 <p className="text-sm font-semibold uppercase tracking-widest text-foreground/60 italic leading-none">Years of Excellence</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-gold font-bold tracking-widest uppercase text-sm block px-4 py-1.5 glass w-fit rounded-full border border-gold/10">Traditional & Modern</span>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white leading-tight">Authentic Indian Flavors Crafted with <span className="gold-text-gradient italic">Passion & Love.</span></h2>
              </div>
              <p className="text-foreground/70 leading-relaxed text-lg">
                For over a decade, Atithi has been a cornerstone of authentic Indian cuisine. We believe that food is not just about taste; it&apos;s about feelings, memories, and the joy of sharing. Our chefs use traditional recipes passed down through generations, elevated with premium ingredients and modern culinary techniques.
              </p>
              <div className="grid grid-cols-2 gap-8 py-6">
                <div className="flex gap-4 items-start">
                  <div className="bg-gold/10 p-3 rounded-2xl text-gold border border-gold/20">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1">Freshly Made</h5>
                    <p className="text-sm text-foreground/60">Every dish is prepared fresh only after your order.</p>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                    <div className="bg-gold/10 p-3 rounded-2xl text-gold border border-gold/20 mr-3">
                        <MapPin size={24} />
                    </div>
                  <div>
                    <h5 className="font-bold text-white mb-1">Authentic Sourcing</h5>
                    <p className="text-sm text-foreground/60">Spices sourced directly from the heart of India.</p>
                  </div>
                </div>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-3 text-gold font-bold p-1 group overflow-hidden relative"
              >
                <span>Read More About Us</span>
                <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-4 transition-transform duration-300" />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gold/30 group-hover:w-full transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-32 bg-background-dark">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-widest uppercase text-sm block">Discover Taste</span>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white">Our Featured <br /><span className="gold-text-gradient">Culinary Masterpieces.</span></h2>
            </div>
            <Link
              href="/menu"
              className="px-6 py-3 border border-gold/20 text-gold hover:bg-gold hover:text-background-dark font-bold rounded-xl transition-all"
            >
              See All Menu
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDishes.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative glass rounded-[40px] px-8 py-20 md:py-24 text-center overflow-hidden border-gold/20 group hover:border-gold/40 transition-all duration-500">
             <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 blur-[150px] -z-10 rounded-full group-hover:bg-gold/20 transition-all" />
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[150px] -z-10 rounded-full group-hover:bg-gold/10 transition-all" />

             <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 max-w-3xl mx-auto">
               Ready to Taste the <span className="gold-text-gradient italic font-black">Difference?</span>
             </h2>
             <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed">
               Order your favorite dishes online and experience the same premium taste in the comfort of your home. Fast, fresh, and flavored to perfection.
             </p>
             <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
               <Link
                 href="/menu"
                 className="px-12 py-4 bg-gold text-background-dark font-black rounded-xl hover:scale-105 active:scale-95 transition-all text-lg tracking-tight"
               >
                 Order Online Now
               </Link>
               <div className="flex items-center gap-4 text-white font-bold text-lg">
                  <div className="bg-gold/10 p-2 rounded-full text-gold">
                    <Phone size={24} />
                  </div>
                  <span>+91 88735 05152</span>
               </div>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
