'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/useCartStore';
import toast from 'react-hot-toast';

import CheckoutForm from '@/components/CheckoutForm';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart, getTotalPrice } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);
  
  const totalPrice = getTotalPrice();
  const deliveryCharge = 50;
  const tax = totalPrice * 0.05;
  const grandTotal = totalPrice + deliveryCharge + tax;

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    landmark: '',
    instructions: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    clearCart();
    router.push('/success');
  };

  useEffect(() => {
    if (items.length === 0) {
      router.push('/menu');
    }
  }, [items.length, router]);

  if (items.length === 0) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background-dark">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-end mb-16 border-b border-gold/5 pb-8">
             <div className="space-y-4">
               <Link href="/cart" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors group mb-4">
                 <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                 <span className="font-bold text-xs uppercase tracking-widest leading-none mt-0.5 italic">Back to Cart</span>
               </Link>
               <h1 className="text-4xl md:text-6xl font-playfair font-black text-white leading-tight">Secure <span className="gold-text-gradient italic">Checkout.</span></h1>
             </div>
             <p className="text-foreground/40 font-bold uppercase tracking-widest text-xs italic">
                Final step to flavors
             </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Section */}
            <div className="lg:col-span-8 space-y-12">
               <CheckoutForm formData={formData} onInputChange={handleInputChange} />
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="glass p-8 rounded-[40px] sticky top-32 border-gold/20 shadow-2xl space-y-8">
                 <h2 className="text-2xl font-playfair font-black text-white italic border-b border-gold/5 pb-6">Final Order Info</h2>
                 
                 <div className="max-h-[300px] overflow-y-auto pr-2 space-y-4 no-scrollbar">
                    {items.map((item) => (
                       <div key={item.id} className="flex justify-between items-center bg-surface/50 p-3 rounded-2xl border border-gold/5 group hover:border-gold/20 transition-all duration-300">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 relative rounded-xl overflow-hidden border border-gold/10 group-hover:scale-105 transition-transform">
                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                             </div>
                             <div>
                                <h4 className="text-sm font-bold text-white group-hover:text-gold transition-colors">{item.name}</h4>
                                <p className="text-[10px] text-foreground/40 uppercase tracking-widest font-black italic">Qty: {item.quantity}</p>
                             </div>
                          </div>
                          <span className="text-sm font-bold gold-text-gradient font-inter">₹{item.price * item.quantity}</span>
                       </div>
                    ))}
                 </div>

                 <div className="space-y-4 pt-6 border-t border-gold/10">
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-foreground/40 font-bold uppercase tracking-widest italic">Subtotal</span>
                       <span className="text-white font-bold font-inter tracking-tight">₹{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-foreground/40 font-bold uppercase tracking-widest italic">Delivery</span>
                       <span className="text-green-500 font-bold font-inter tracking-tight">₹{deliveryCharge}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-foreground/40 font-bold uppercase tracking-widest italic leading-none">Taxes <br /><span className="text-[8px] opacity-40">GST @ 5%</span></span>
                       <span className="text-white font-bold font-inter tracking-tight">₹{tax.toFixed(0)}</span>
                    </div>
                    
                    <div className="border-t border-gold/5 pt-6 mt-6">
                       <div className="flex justify-between items-end mb-10">
                          <span className="text-lg font-playfair font-black text-white uppercase italic tracking-tight">Total Payable</span>
                          <span className="text-4xl font-black gold-text-gradient font-inter tracking-tighter drop-shadow-xl">₹{grandTotal.toLocaleString()}</span>
                       </div>
                       
                       <button
                         onClick={handleSubmit}
                         disabled={isLoading || !formData.name || !formData.mobile || !formData.address}
                         className="flex items-center justify-center gap-3 w-full py-5 bg-gold text-background-dark font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all text-xl shadow-[0_20px_50px_-10px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:scale-100 group relative overflow-hidden"
                       >
                         {isLoading ? (
                            <div className="flex items-center gap-4">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    className="w-6 h-6 border-4 border-background-dark border-t-transparent rounded-full"
                                />
                                <span className="uppercase tracking-tight text-lg">Processing...</span>
                            </div>
                         ) : (
                            <div className="flex items-center gap-3">
                                <CheckCircle2 size={24} className="group-hover:rotate-12 transition-transform" />
                                <span className="uppercase tracking-tight text-lg">Place Order Now</span>
                            </div>
                         )}
                       </button>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
