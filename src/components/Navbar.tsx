import { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 bg-[#0a192f]/95 border-b border-[#d4af37]/20 backdrop-blur-sm">
      <a href="#" className="flex items-center bg-white px-2.5 py-1 md:py-1.5 rounded-md shadow-sm text-[18px] md:text-[22px] font-sans transition-transform hover:scale-105">
        <MapPin className="text-[#F5A623] w-5 h-5 md:w-6 md:h-6 mr-1" strokeWidth={2.5} />
        <span className="font-bold text-[#F5A623]">Affordable</span>
        <span className="font-bold text-[#1B3A6B]">Citations</span>
      </a>

      <nav className="hidden md:flex gap-5 text-[11px] xl:text-[12px] uppercase tracking-[1px]">
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            className="text-white/80 hover:text-[#d4af37] hover:opacity-100 transition-colors"
          >
            {link.name}
          </a>
        ))}
      </nav>

      <button 
        className="md:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#112240] border-b border-white/10 shadow-xl p-4 flex flex-col space-y-4 text-center md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[12px] font-bold tracking-wider uppercase text-white/80 hover:text-[#d4af37]"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
