'use client';

import { User, MapPin } from 'lucide-react';

interface CheckoutFormProps {
  formData: {
    name: string;
    mobile: string;
    email: string;
    address: string;
    landmark: string;
    instructions: string;
  };
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const CheckoutForm = ({ formData, onInputChange }: CheckoutFormProps) => {
  return (
    <div className="space-y-12">
      <div className="glass p-8 md:p-12 rounded-[40px] border-gold/10 space-y-10 group hover:border-gold/30 transition-all duration-500 shadow-2xl">
        <div className="flex items-center gap-4 border-b border-gold/5 pb-6">
          <div className="bg-gold p-3 rounded-2xl text-background-dark shadow-xl hover:rotate-12 transition-transform">
            <User size={24} />
          </div>
          <h3 className="text-3xl font-playfair font-bold text-white leading-none">Personal Details</h3>
          <div className="h-[2px] flex-grow bg-gold/5 ml-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-black tracking-widest text-foreground/40 float-left ml-4 italic">Full Name *</label>
            <input
              required
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={onInputChange}
              className="w-full bg-surface-light border border-gold/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold text-white transition-all placeholder:text-foreground/20 font-medium"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-black tracking-widest text-foreground/40 float-left ml-4 italic">Mobile Number *</label>
            <input
              required
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={onInputChange}
              className="w-full bg-surface-light border border-gold/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold text-white transition-all placeholder:text-foreground/20 font-medium"
            />
          </div>
          <div className="md:col-span-2 space-y-3">
            <label className="text-[10px] uppercase font-black tracking-widest text-foreground/40 float-left ml-4 italic">Email Address (Optional)</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={onInputChange}
              className="w-full bg-surface-light border border-gold/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold text-white transition-all placeholder:text-foreground/20 font-medium"
            />
          </div>
        </div>
      </div>

      <div className="glass p-8 md:p-12 rounded-[40px] border-gold/10 space-y-10 group hover:border-gold/30 transition-all duration-500 shadow-2xl">
        <div className="flex items-center gap-4 border-b border-gold/5 pb-6">
          <div className="bg-gold p-3 rounded-2xl text-background-dark shadow-xl hover:rotate-12 transition-transform">
            <MapPin size={24} />
          </div>
          <h3 className="text-3xl font-playfair font-bold text-white leading-none">Delivery Destination</h3>
          <div className="h-[2px] flex-grow bg-gold/5 ml-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-2 space-y-3">
            <label className="text-[10px] uppercase font-black tracking-widest text-foreground/40 float-left ml-4 italic">Complete Address *</label>
            <textarea
              required
              name="address"
              rows={3}
              placeholder="Apartment, Street, Area..."
              value={formData.address}
              onChange={onInputChange}
              className="w-full bg-surface-light border border-gold/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold text-white transition-all placeholder:text-foreground/20 font-medium resize-none"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-black tracking-widest text-foreground/40 float-left ml-4 italic">Landmark (Optional)</label>
            <input
              type="text"
              name="landmark"
              placeholder="Near Mall, Park, etc."
              value={formData.landmark}
              onChange={onInputChange}
              className="w-full bg-surface-light border border-gold/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold text-white transition-all placeholder:text-foreground/20 font-medium"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-black tracking-widest text-foreground/40 float-left ml-4 italic">Special Instructions</label>
            <input
              type="text"
              name="instructions"
              placeholder="Spicy level, Less salt, etc."
              value={formData.instructions}
              onChange={onInputChange}
              className="w-full bg-surface-light border border-gold/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold text-white transition-all placeholder:text-foreground/20 font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
