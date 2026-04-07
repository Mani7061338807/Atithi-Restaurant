'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface OrderSummaryProps {
  totalPrice: number;
  showCheckoutButton?: boolean;
}

const OrderSummary = ({ totalPrice, showCheckoutButton = false }: OrderSummaryProps) => {
  const deliveryCharge = 50;
  const tax = totalPrice * 0.05; // 5% GST
  const grandTotal = totalPrice + deliveryCharge + tax;

  return (
    <div className="glass p-8 rounded-[40px] sticky top-32 border-gold/20 shadow-2xl">
      <h2 className="text-2xl font-playfair font-black text-white mb-8 italic">Order Summary</h2>
      <div className="space-y-6">
        <div className="flex justify-between items-center text-sm">
          <span className="text-foreground/60 font-medium">Subtotal</span>
          <span className="text-white font-bold font-inter tracking-tight">₹{totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-foreground/60 font-medium">Delivery Charge</span>
          <span className="text-green-500 font-bold font-inter tracking-tight">₹{deliveryCharge}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <div className="flex flex-col">
            <span className="text-foreground/60 font-medium">Estimated Taxes</span>
            <span className="text-[10px] text-foreground/30 uppercase tracking-widest font-black italic">GST @ 5%</span>
          </div>
          <span className="text-white font-bold font-inter tracking-tight">₹{tax.toFixed(0)}</span>
        </div>
        
        <div className="border-t border-gold/10 pt-6 mt-6">
          <div className="flex justify-between items-end mb-10">
            <span className="text-lg font-playfair font-bold text-white">Grand Total</span>
            <span className="text-4xl font-black gold-text-gradient font-inter tracking-tighter shadow-gold/20 drop-shadow-xl">₹{grandTotal.toLocaleString()}</span>
          </div>
          {showCheckoutButton && (
            <Link
              href="/checkout"
              className="flex items-center justify-center gap-3 w-full py-5 bg-gold text-background-dark font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all text-xl shadow-[0_20px_50px_-10px_rgba(212,175,55,0.3)] group overflow-hidden relative"
            >
              <span className="relative z-10">Secure Checkout</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          )}
          <p className="text-[10px] text-center text-foreground/40 mt-6 uppercase tracking-widest font-black italic">Full Payment Required on Delivery</p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
