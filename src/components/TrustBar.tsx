export default function TrustBar() {
  const features = [
    { value: "8+ Years", label: "Experience" },
    { value: "500+", label: "Happy Clients" },
    { value: "100%", label: "Manual Submits" },
    { value: "NAP", label: "Consistency" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-4 border-t border-white/10 mt-2">
      {features.map((feature, idx) => (
        <div key={idx} className="text-center md:text-left text-[11px] text-gray">
          <b className="block text-gold text-[13px]">{feature.value}</b>
          {feature.label}
        </div>
      ))}
    </div>
  );
}
