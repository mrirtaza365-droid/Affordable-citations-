export default function FAQ() {
  const faqs = [
    { q: "Why citations?", a: "They improve local search rankings and visibility." },
    { q: "Manual or Auto?", a: "100% manual submissions for safety." },
    { q: "Delivery time?", a: "Typically 2 to 5 business days." },
    { q: "Do you offer GMB?", a: "Yes, complete setup and optimization." },
    { q: "What are they?", a: "Mentions of your business NAP online." },
    { q: "Why Fiverr?", a: "Fiverr provides secure payment processing." },
  ];

  return (
    <section id="faq" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6">
      {faqs.map((faq, i) => (
        <div key={i} className="text-[11px] bg-white/5 p-3 rounded border border-white/5 hover:bg-white/10 transition-colors">
          <div className="font-bold text-gold mb-1">{faq.q}</div>
          <div className="text-gray leading-snug">{faq.a}</div>
        </div>
      ))}
    </section>
  );
}
