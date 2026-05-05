import TrustBar from './TrustBar';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-navy to-soft-navy border border-white/5 rounded-lg p-6 lg:p-8 relative flex flex-col justify-center bg-soft-navy">
      <div className="inline-block px-3 py-1 bg-gold/10 text-gold rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 w-fit">
        Trusted Local SEO Experts
      </div>
      
      <h1 className="text-3xl md:text-[42px] font-extrabold leading-[1.1] mb-3 bg-gradient-to-r from-white to-gold bg-clip-text text-transparent">
        Get Your Business Found<br className="hidden sm:block" /> Everywhere Online
      </h1>
      
      <p className="text-[15px] sm:text-[16px] text-gray max-w-[90%] mb-6">
        Professional Local Citation Building with 8+ years of expertise. We manually submit your business to high-authority directories with 100% NAP accuracy.
      </p>
      
      <div className="flex flex-wrap gap-3 mb-6">
        <a 
          href="https://fiverr.com/hannah_jasminee" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-gold text-navy px-6 py-3 rounded text-sm font-bold hover:bg-[#e6c459] transition-colors"
        >
          Order Now on Fiverr
        </a>
        <a 
          href="https://wa.me/923233882124" 
          target="_blank" 
          rel="noopener noreferrer"
          className="border border-gold text-gold px-6 py-3 rounded text-sm font-bold hover:bg-gold/10 transition-colors"
        >
          Contact WhatsApp
        </a>
      </div>

      <TrustBar />
    </section>
  );
}
