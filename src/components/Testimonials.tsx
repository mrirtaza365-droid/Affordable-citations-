import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { name: "Michael, USA", text: "Outstanding service! AffordableCitations helped our new plumbing business get on the map." },
    { name: "Sarah, UK", text: "The communication was excellent. The Excel report provided at the end was very detailed." },
    { name: "David, AUS", text: "They fixed all duplicate listings and optimized my GMB. Great work!" }
  ];

  return (
    <section className="bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6">
      <h3 className="m-0 mb-4 text-base text-gold font-bold">Client Reviews</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {reviews.map((rev, i) => (
          <div key={i} className="bg-white/5 p-3 rounded border border-white/5">
            <div className="flex mb-1.5">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-3 h-3 text-gold fill-current" />
              ))}
            </div>
            <p className="text-[11px] text-gray italic mb-2 leading-relaxed">"{rev.text}"</p>
            <h5 className="text-[10px] text-white font-bold opacity-80">- {rev.name}</h5>
          </div>
        ))}
      </div>
    </section>
  );
}
