export default function About() {
  return (
    <section id="about" className="bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6 flex flex-col gap-2 relative">
      <div className="w-[60px] h-[60px] rounded-full mb-2 float-right self-end bg-gradient-to-br from-gold to-gray overflow-hidden absolute top-4 right-4 border-2 border-white/10">
         <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120" 
            alt="Consultant" 
            className="w-full h-full object-cover mix-blend-luminosity opacity-80"
          />
      </div>
      
      <h3 className="m-0 text-gold text-base font-bold pr-16 mt-1">Who We Are</h3>
      <p className="text-[12px] leading-relaxed text-gray my-2">
        AffordableCitations helps small businesses improve local search rankings through manual submissions to top-tier directories like Yelp and Google My Business. With over 8 years of experience, we provide a dedicated local citation service.
      </p>
      <ul className="text-[11px] my-2 pl-4 text-white list-disc space-y-1">
        <li>Yelp & GMB Specialist</li>
        <li>100% NAP Accuracy</li>
        <li>Professional Reporting</li>
      </ul>
    </section>
  );
}
