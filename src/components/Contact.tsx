export default function Contact() {
  return (
    <section id="contact" className="bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6" style={{ gridColumn: '1 / -1' }}>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="m-0 mb-1 text-base text-gold font-bold">Contact & Orders</h3>
          <p className="text-[11px] text-gray m-0 max-w-md">We do not accept direct orders to ensure payment safety. All services are strictly handled via Fiverr.</p>
        </div>
        <div className="flex gap-2">
           <a href="https://wa.me/923233882124" target="_blank" rel="noopener noreferrer" className="bg-[#25D366]/20 text-[#25D366] text-[11px] px-3 py-1.5 font-bold rounded hover:bg-[#25D366]/30 transition-colors">WhatsApp</a>
           <a href="mailto:irtazakhan7890@gmail.com" className="bg-white/10 text-white text-[11px] px-3 py-1.5 font-bold rounded hover:bg-white/20 transition-colors">Email Us</a>
           <a href="https://fiverr.com/hannah_jasminee" target="_blank" rel="noopener noreferrer" className="bg-gold text-navy text-[11px] px-3 py-1.5 font-bold rounded hover:brightness-110 transition-colors">Fiverr Profile</a>
        </div>
      </div>
    </section>
  );
}
