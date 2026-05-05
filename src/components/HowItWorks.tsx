export default function HowItWorks() {
  const steps = [
    { step: "1", title: "Order", desc: "Choose your package on Fiverr" },
    { step: "2", title: "Details", desc: "Share your business NAP info" },
    { step: "3", title: "Results", desc: "Get full report on completion" }
  ];

  return (
    <section className="bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6 h-full flex flex-col">
      <h3 className="m-0 mb-4 text-base text-gold font-bold">How It Works</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 items-center">
        {steps.map((s, i) => (
          <div key={i} className="bg-white/5 p-3 flex flex-col items-center text-center rounded border border-white/5 h-full justify-center relative">
            <div className="w-6 h-6 bg-gold text-navy rounded-full text-xs font-bold flex items-center justify-center mb-2">
              {s.step}
            </div>
            <h4 className="text-[13px] text-white font-bold mb-1">{s.title}</h4>
            <p className="text-[10px] text-gray leading-snug">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
