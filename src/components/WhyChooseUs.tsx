import { CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    "8+ Years of Proven Experience",
    "100% Manual Directory Submissions",
    "Guaranteed NAP Consistency",
    "Yelp Expert & GMB Specialist",
  ];

  return (
    <section className="bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6 h-full flex flex-col">
      <h3 className="m-0 mb-4 text-base text-gold font-bold">Why Choose Us</h3>
      <div className="flex flex-col gap-3 flex-1 justify-center">
        {points.map((point, idx) => (
          <div key={idx} className="flex items-start">
            <CheckCircle className="w-4 h-4 text-gold mr-2 flex-shrink-0 mt-0.5" />
            <span className="text-[12px] text-white">{point}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
