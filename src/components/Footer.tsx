import Link from 'next/link';
import { UtensilsCrossed, MapPin, Phone, Mail, Globe, Camera, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-gold/10 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Socials */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-gold p-1.5 rounded-full">
                <UtensilsCrossed size={20} className="text-background-dark" />
              </div>
              <span className="text-xl font-playfair font-bold tracking-tight gold-text-gradient">
                Atithi
              </span>
            </Link>
            <p className="text-sm text-foreground/60 leading-relaxed max-w-xs">
              Order from menu now. Get it packaged and delivered fast at your doorstep. Eat Daily Best and Tasty Indian food Veg, Non-Veg meals from this favourite Top rated and Trusted local restaurant nearby.
            </p>
            <div className="flex gap-4">
              {[Globe, Camera, Send].map((Icon, idx) => (
                <Link key={idx} href="#" className="p-2 bg-background-dark border border-gold/10 rounded-full text-gold hover:bg-gold hover:text-background-dark transition-colors">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-playfair font-semibold text-white">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {['Home', 'Menu', 'About Us', 'Contact', 'Cart'].map((link) => (
                <Link key={link} href={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '')}`} className="text-sm text-foreground/60 hover:text-gold transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-playfair font-semibold text-white">Contact Info</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 group">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/60 group-hover:text-foreground transition-colors">Shri ram complex, Ring bandh road Sitamarhi, Sitamarhi, Bihar, 843302.</span>
              </div>
              <div className="flex items-center gap-3 group">
                <Phone size={18} className="text-gold shrink-0" />
                <span className="text-sm text-foreground/60 group-hover:text-foreground transition-colors">+91 88735 05152</span>
              </div>
              <div className="flex items-center gap-3 group">
                <Mail size={18} className="text-gold shrink-0" />
                <span className="text-sm text-foreground/60 group-hover:text-foreground transition-colors">RFC843302@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6 px-6 py-8 glass rounded-2xl">
            <h4 className="text-lg font-playfair font-semibold text-white">Opening Hours</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-foreground/60">Mon - Sun</span>
                <span className="text-gold font-medium">11 AM - 08 PM</span>
              </div>
              <p className="text-[10px] text-foreground/40 mt-4 text-center uppercase tracking-widest font-semibold italic">Open 7 days a week</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/5 pt-8 text-center sm:flex sm:justify-between sm:items-center gap-4">
            <p className="text-xs text-foreground/40 mb-4 sm:mb-0">
               © {new Date().getFullYear()} Atithi Family Restaurant. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-foreground/40">
                <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
                <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
