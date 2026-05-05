import { MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-center py-4 bg-navy border-t border-[#d4af37]/20 mt-4">
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center bg-white px-2 py-0.5 rounded shadow-sm text-[15px] md:text-[18px] font-sans mb-1">
          <MapPin className="text-[#F5A623] w-4 h-4 mr-0.5" strokeWidth={2.5} />
          <span className="font-bold text-[#F5A623]">Affordable</span>
          <span className="font-bold text-[#1B3A6B]">Citations</span>
        </div>
        <p className="text-[10px] text-gray uppercase tracking-widest font-bold">
          &copy; {currentYear !== 2025 ? '2025 - ' + currentYear : '2025'} AffordableCitations.
        </p>
        <p className="text-[9px] text-[#555] max-w-sm mx-auto">
          Building Your Local Presence, One Citation at a Time. Professional manual local citation building and SEO services.
        </p>
      </div>
    </footer>
  );
}
